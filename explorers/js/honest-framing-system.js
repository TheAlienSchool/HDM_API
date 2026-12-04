/**
 * HONEST FRAMING PROTOCOL :: SUPABASE DESIGN SYSTEM
 *
 * The bridge between HDM Insights Academy pages and the Supabase
 * 'epistemological_guardrails' table. That table holds a copy of the
 * Active Insights glossary (active-insights/active-insights-glossary.json),
 * refreshed by scripts/sync_glossary_to_guardrails.py.
 *
 * Each tooltip names what a term means, why it matters, and what kind of
 * knowing it carries (practice, metaphor, proof, equation...).
 * Name the mechanism. Keep the magic.
 *
 * Usage:
 *   <span data-guardrail="Somatic Tether">body</span>
 *   <span data-guardrail="steeping">steeping</span>   (aliases resolve too)
 *   HonestFramingSystem.initialize(supabaseClient);
 *
 * Elements added after initialize() work as well :: events are delegated.
 */

class HonestFramingProtocol {
    constructor() {
        this.supabase = null;
        this.byKey = new Map();      // lowercased term / alias -> entry
        this.ready = null;           // Promise for the dictionary load
        this.tooltipEl = null;
        this.isInitialized = false;

        this.theme = {
            bg: 'rgba(8, 8, 8, 0.98)',
            border: 'rgba(196, 98, 45, 0.25)',
            title: '#FDFBE2',
            formula: '#C4622D',
            literal: '#8A7D71',
            human: 'rgba(253, 251, 226, 0.75)',
            validityText: 'rgba(196, 140, 80, 0.5)',
            guardrailText: 'rgba(196, 98, 45, 0.55)'
        };
    }

    initialize(supabaseClient) {
        if (this.isInitialized) return this.ready;
        this.supabase = supabaseClient || null;

        this.injectStyles();
        this.createTooltipElement();
        this.bindDelegated();
        this.ready = this.loadDictionary();

        this.isInitialized = true;
        return this.ready;
    }

    /** One read for the whole dictionary :: it is small and public. */
    async loadDictionary() {
        if (!this.supabase) return 0;
        try {
            const { data, error } = await this.supabase
                .from('epistemological_guardrails')
                .select('term, concept_title, literal_translation, human_translation, validity_check, guardrail, aliases, category, source_url');
            if (error) throw error;
            (data || []).forEach(entry => {
                this.byKey.set(entry.term.toLowerCase(), entry);
                (entry.aliases || []).forEach(a => {
                    const k = String(a).toLowerCase();
                    if (!this.byKey.has(k)) this.byKey.set(k, entry);
                });
            });
            return this.byKey.size;
        } catch (err) {
            console.warn(':: Honest Framing :: the dictionary is resting; tooltips will hold their gentle fallback.', err);
            return 0;
        }
    }

    lookup(term) {
        return this.byKey.get(String(term || '').trim().toLowerCase()) || null;
    }

    injectStyles() {
        const style = document.createElement('style');
        style.textContent = `
            [data-guardrail] {
                cursor: help;
                border-bottom: 1px dashed ${this.theme.validityText};
                transition: border-color 0.2s, color 0.2s;
            }
            [data-guardrail]:hover, [data-guardrail]:focus-visible {
                border-bottom-color: ${this.theme.formula};
                color: ${this.theme.title};
                outline: none;
            }
            #hdm-guardrail-tooltip {
                position: fixed;
                z-index: 10000;
                max-width: 360px;
                padding: 18px 20px;
                background: ${this.theme.bg};
                border: 1px solid ${this.theme.border};
                box-shadow: 0 16px 48px rgba(0,0,0,0.8);
                pointer-events: none;
                opacity: 0;
                transition: opacity 0.25s cubic-bezier(0.16, 1, 0.3, 1);
                backdrop-filter: blur(12px);
                font-family: 'Inter', sans-serif;
            }
            #hdm-guardrail-tooltip.visible { opacity: 1; }
            @media (prefers-reduced-motion: reduce) { #hdm-guardrail-tooltip { transition: none; } }

            .hft-formula { font-family: monospace; font-size: 0.65rem; color: ${this.theme.formula}; letter-spacing: 0.22em; text-transform: uppercase; margin-bottom: 6px; }
            .hft-title { font-family: 'Playfair Display', serif; font-size: 1.15rem; font-style: italic; color: ${this.theme.title}; margin-bottom: 12px; }
            .hft-human { font-size: 0.85rem; color: ${this.theme.human}; line-height: 1.7; margin-bottom: 12px; }
            .hft-literal { font-family: 'Playfair Display', serif; font-size: 0.9rem; font-style: italic; color: ${this.theme.literal}; line-height: 1.8; margin-bottom: 12px; border-left: 1px solid rgba(196,140,80,0.25); padding-left: 14px; }
            .hft-validity, .hft-guardrail { font-family: monospace; font-size: 0.65rem; letter-spacing: 0.08em; line-height: 1.6; }
            .hft-validity { color: ${this.theme.validityText}; }
            .hft-validity::before { content: '✓  '; }
            .hft-guardrail { color: ${this.theme.guardrailText}; margin-top: 6px; }
            .hft-guardrail::before { content: '·  '; }
            .hft-validity:empty, .hft-guardrail:empty, .hft-literal:empty { display: none; }
        `;
        document.head.appendChild(style);
    }

    createTooltipElement() {
        this.tooltipEl = document.createElement('div');
        this.tooltipEl.id = 'hdm-guardrail-tooltip';
        this.tooltipEl.setAttribute('role', 'tooltip');
        this.tooltipEl.setAttribute('aria-hidden', 'true');
        ['formula', 'title', 'human', 'literal', 'validity', 'guardrail'].forEach(part => {
            const div = document.createElement('div');
            div.className = `hft-${part}`;
            this.tooltipEl.appendChild(div);
        });
        document.body.appendChild(this.tooltipEl);
    }

    part(name) { return this.tooltipEl.querySelector(`.hft-${name}`); }

    bindDelegated() {
        const target = e => e.target.closest && e.target.closest('[data-guardrail]');
        document.addEventListener('mouseover', e => { const el = target(e); if (el) this.show(el); });
        document.addEventListener('mouseout', e => { const el = target(e); if (el && !el.contains(e.relatedTarget)) this.hide(); });
        document.addEventListener('focusin', e => { const el = target(e); if (el) this.show(el); });
        document.addEventListener('focusout', e => { if (target(e)) this.hide(); });
        document.addEventListener('keydown', e => { if (e.key === 'Escape') this.hide(); });
        // Touch screens :: a tap opens the entry, a tap elsewhere rests it
        document.addEventListener('click', e => { const el = target(e); if (el) this.show(el); else this.hide(); });
        // Keyboard reach for marked terms
        const tabbable = root => root.querySelectorAll && root.querySelectorAll('[data-guardrail]:not([tabindex])')
            .forEach(el => el.setAttribute('tabindex', '0'));
        tabbable(document);
        new MutationObserver(muts => muts.forEach(m => m.addedNodes.forEach(n => n.nodeType === 1 && (n.matches('[data-guardrail]:not([tabindex])') ? n.setAttribute('tabindex', '0') : tabbable(n)))))
            .observe(document.body, { childList: true, subtree: true });
    }

    async show(el) {
        const term = el.getAttribute('data-guardrail');
        if (this.ready) await this.ready;
        const entry = this.lookup(term);

        const content = entry || {
            term,
            concept_title: term,
            human_translation: 'This word is still steeping. Its meaning is being written.',
            literal_translation: '',
            validity_check: '',
            guardrail: 'Hold it with curiosity :: the glossary grows with the work.'
        };

        this.part('formula').textContent = entry ? (entry.category || 'term') : 'in formation';
        this.part('title').textContent = content.concept_title || content.term;
        this.part('human').textContent = content.human_translation || '';
        this.part('literal').textContent = content.literal_translation || '';
        this.part('validity').textContent = content.validity_check || '';
        this.part('guardrail').textContent = content.guardrail || '';

        const rect = el.getBoundingClientRect();
        let left = rect.left - 180 + rect.width / 2;
        if (left + 380 > window.innerWidth) left = window.innerWidth - 380;
        if (left < 20) left = 20;
        let top = rect.bottom + 15;
        this.tooltipEl.style.left = left + 'px';
        this.tooltipEl.style.top = top + 'px';
        this.tooltipEl.classList.add('visible');
        this.tooltipEl.setAttribute('aria-hidden', 'false');
        // Flip above when the tooltip would run past the bottom edge
        const h = this.tooltipEl.offsetHeight;
        if (top + h > window.innerHeight - 10 && rect.top - h - 15 > 10) {
            this.tooltipEl.style.top = (rect.top - h - 15) + 'px';
        }
    }

    hide() {
        if (!this.tooltipEl) return;
        this.tooltipEl.classList.remove('visible');
        this.tooltipEl.setAttribute('aria-hidden', 'true');
    }
}

window.HonestFramingSystem = new HonestFramingProtocol();
