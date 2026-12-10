import { useId, useState } from "react";
import { UNIT_CHOICES, unitModel, type UnitCentimetres } from "@/lib/units";

type Measure = "length" | "area" | "volume";
const format = (value: number) =>
  new Intl.NumberFormat("en", { maximumFractionDigits: 3 }).format(value);

export default function UnitLab({
  initialMeasure = "length",
}: {
  initialMeasure?: Measure;
}) {
  const id = useId();
  const [unitCm, setUnitCm] = useState<UnitCentimetres>(10);
  const [measure, setMeasure] = useState<Measure>(initialMeasure);
  const model = unitModel(unitCm);
  const label =
    measure === "length"
      ? `${format(model.railUnits)} u`
      : measure === "area"
        ? `${format(model.squareAreaUnits)} u²`
        : `${format(model.cubeVolumeUnits)} u³`;
  const physical =
    measure === "length"
      ? `${model.railCm} cm`
      : measure === "area"
        ? `${model.squareAreaCm2} cm²`
        : `${model.cubeVolumeCm3} cm³`;
  const unitQuantity =
    measure === "length"
      ? `${unitCm} cm`
      : measure === "area"
        ? `${model.unitAreaCm2} cm²`
        : `${model.unitVolumeCm3} cm³`;

  return (
    <section className="unit-lab" aria-labelledby={`${id}-title`}>
      <span className="eyebrow">THE RULER WORKSHOP :: A SYMBOL WITH A JOB</span>
      <h4 id={`${id}-title`}>We keep the object. We choose the unit.</h4>
      <p>
        Read <strong>u</strong> as “unit.” We first choose a reference length,
        then count how many copies fit. A new ruler changes the numerical
        measure while the object keeps its physical size.
      </p>
      <div
        className="unit-options"
        role="group"
        aria-label="Choose the reference length represented by one unit"
      >
        {UNIT_CHOICES.map(unit => (
          <button
            type="button"
            key={unit}
            aria-pressed={unitCm === unit}
            onClick={() => setUnitCm(unit)}
          >
            1 u = {unit} cm
          </button>
        ))}
      </div>
      <div
        className="unit-measures"
        role="group"
        aria-label="Choose what we measure"
      >
        {(["length", "area", "volume"] as const).map(kind => (
          <button
            type="button"
            key={kind}
            aria-pressed={measure === kind}
            onClick={() => setMeasure(kind)}
          >
            {kind === "length"
              ? "Length · u"
              : kind === "area"
                ? "Area · u²"
                : "Volume · u³"}
          </button>
        ))}
      </div>
      <svg
        className="unit-diagram"
        viewBox="0 0 400 155"
        role="img"
        aria-label={`The same ${measure === "length" ? "20-centimetre toy rail" : measure === "area" ? "square with 10-centimetre sides" : "cube with 10-centimetre edges"} measures ${label} when one ${measure === "length" ? "length" : measure === "area" ? "square" : "cubic"} unit represents ${unitQuantity}.`}
      >
        {measure === "length" ? (
          <>
            <text x="20" y="25">
              THE SAME 20-CM TOY RAIL
            </text>
            <rect
              x="20"
              y="44"
              width="360"
              height="36"
              rx="2"
              fill="#e3e0d4"
              stroke="#292a25"
              strokeWidth="2"
            />
            {Array.from({ length: model.railUnits + 1 }, (_, index) => (
              <line
                key={index}
                x1={20 + index * (360 / model.railUnits)}
                y1="44"
                x2={20 + index * (360 / model.railUnits)}
                y2="80"
                stroke="#292a25"
                strokeWidth="2"
              />
            ))}
            <line
              x1="20"
              y1="111"
              x2={20 + 360 / model.railUnits}
              y2="111"
              stroke="#777967"
              strokeWidth="3"
            />
            <line x1="20" y1="103" x2="20" y2="119" stroke="#777967" />
            <line
              x1={20 + 360 / model.railUnits}
              y1="103"
              x2={20 + 360 / model.railUnits}
              y2="119"
              stroke="#777967"
            />
            <text x="20" y="143">
              ONE REFERENCE LENGTH :: {unitCm} cm = 1 u
            </text>
          </>
        ) : measure === "area" ? (
          <>
            <rect
              x="24"
              y="20"
              width="110"
              height="110"
              fill="#e3e0d4"
              stroke="#292a25"
              strokeWidth="2"
            />
            {unitCm === 5 && (
              <>
                <path d="M79 20V130M24 75H134" stroke="#777967" />
              </>
            )}
            <text x="157" y="50">
              THE SAME SQUARE
            </text>
            <text x="157" y="77">
              10 cm × 10 cm
            </text>
            <text x="157" y="104">
              AREA :: {label}
            </text>
            <text x="24" y="150">
              1 u² = {model.unitAreaCm2} cm²
            </text>
          </>
        ) : (
          <>
            <path
              d="M27 48L65 22H146L108 48Z"
              fill="#f2f0e6"
              stroke="#292a25"
              strokeWidth="2"
            />
            <path
              d="M108 48L146 22V103L108 130Z"
              fill="#cac7bb"
              stroke="#292a25"
              strokeWidth="2"
            />
            <rect
              x="27"
              y="48"
              width="81"
              height="82"
              fill="#e3e0d4"
              stroke="#292a25"
              strokeWidth="2"
            />
            <text x="168" y="48">
              THE SAME CUBE
            </text>
            <text x="168" y="75">
              Edge :: 10 cm
            </text>
            <text x="168" y="102">
              VOLUME :: {label}
            </text>
            <text x="27" y="150">
              1 u³ = {model.unitVolumeCm3} cm³
            </text>
          </>
        )}
      </svg>
      <div className="unit-readout" role="status" aria-live="polite">
        <strong>
          {physical} = {label}
        </strong>
        <span>
          One{" "}
          {measure === "length"
            ? "length unit"
            : measure === "area"
              ? "unit square"
              : "unit cube"}{" "}
          represents {unitQuantity}.
        </span>
      </div>
      {measure === "length" ? (
        <p>
          Our {unitCm}-cm reference fits along the {model.railCm}-cm toy rail{" "}
          {format(model.railUnits)} {model.railUnits === 1 ? "time" : "times"}.
          Changing the reference leaves the toy rail itself in place.
        </p>
      ) : measure === "area" ? (
        <p>
          One square unit covers a square with 1-u sides. We count area by unit
          squares, including fractions of a square. Our fixed square covers{" "}
          {format(model.squareAreaUnits)} u² with this reference.
        </p>
      ) : (
        <p>
          One cubic unit fills a cube with 1-u edges. We count volume by unit
          cubes, including fractions of a cube. Our fixed cube occupies{" "}
          {format(model.cubeVolumeUnits)} u³ with this reference.
        </p>
      )}
      <div className="unit-connection">
        <strong>Back to BC :: choosing the frame</strong>
        <p>
          Our main triangle lab chooses base BC as <strong>1 u</strong>. In this
          ruler example, let BC be {model.baseCm} cm and AB be {model.railCm}{" "}
          cm. Both use the same chosen reference:
        </p>
        <p className="mono">
          r = AB ÷ BC = {format(model.railUnits)} u ÷ {format(model.baseUnits)}{" "}
          u = {format(model.ratio)}
        </p>
        <p>
          The common length unit cancels in the ratio. We can change our
          reference and preserve r. Pixels control the drawing’s screen size;
          the chosen unit controls what its length labels mean.
        </p>
      </div>
    </section>
  );
}
