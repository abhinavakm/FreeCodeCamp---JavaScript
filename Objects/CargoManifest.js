function normalizeUnits(manifest) {
  let copy = { ...manifest };

  if (copy.unit === "lb") {
    copy.weight = copy.weight * 0.45;
    copy.unit = "kg";
  }

  return copy;
}


function validateManifest(manifest) {
  let errors = {};

  if (
    typeof manifest !== "object" ||
    manifest === null ||
    Array.isArray(manifest)
  ) {
    return {
      manifest: "Invalid input type. Must be an object."
    };
  }

  // Validate containerId
  if (!Object.prototype.hasOwnProperty.call(manifest, "containerId")) {
    errors.containerId = "Missing";
  } else if (
    typeof manifest.containerId !== "number" ||
    !Number.isInteger(manifest.containerId) ||
    manifest.containerId <= 0
  ) {
    errors.containerId = "Invalid";
  }

  // Validate destination
  if (!Object.prototype.hasOwnProperty.call(manifest, "destination")) {
    errors.destination = "Missing";
  } else if (
    typeof manifest.destination !== "string" ||
    manifest.destination.trim() === ""
  ) {
    errors.destination = "Invalid";
  }

  // Validate weight
  if (!Object.prototype.hasOwnProperty.call(manifest, "weight")) {
    errors.weight = "Missing";
  } else if (
    typeof manifest.weight !== "number" ||
    !Number.isFinite(manifest.weight) ||
    manifest.weight <= 0
  ) {
    errors.weight = "Invalid";
  }

  // Validate unit
  if (!Object.prototype.hasOwnProperty.call(manifest, "unit")) {
    errors.unit = "Missing";
  } else if (
    typeof manifest.unit !== "string" ||
    !["lb", "kg"].includes(manifest.unit)
  ) {
    errors.unit = "Invalid";
  }

  // Validate hazmat
  if (!Object.prototype.hasOwnProperty.call(manifest, "hazmat")) {
    errors.hazmat = "Missing";
  } else if (typeof manifest.hazmat !== "boolean") {
    errors.hazmat = "Invalid";
  }

  return errors;
}


function processManifest(manifest) {
  let validatedManifest = validateManifest(manifest);

  if (Object.keys(validatedManifest).length === 0) {
    let normalizedManifest = normalizeUnits(manifest);

    console.log(`Validation success: ${manifest.containerId}`);
    console.log(`Total weight: ${normalizedManifest.weight} kg`);

  } else {
    console.log(`Validation error: ${manifest?.containerId}`);
    console.log(validatedManifest);
  }
}
