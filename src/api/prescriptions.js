const prescriptions = [];

function delay(ms = 300) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const validDoctors = ['Dr. Smith', 'Dr. Johnson', 'Dr. Lee', 'Dr. Patel', 'Dr. Brown'];

function validatePrescription(prescription) {
  const errors = [];
  if (!prescription.patient || prescription.patient.trim().length < 2) {
    errors.push('Patient name is required and must be at least 2 characters.');
  }
  if (!prescription.doctor || prescription.doctor.trim().length < 2) {
    errors.push('Doctor name is required and must be at least 2 characters.');
  }
  if (!prescription.medication || prescription.medication.trim().length < 2) {
    errors.push('Medication name is required and must be at least 2 characters.');
  }
  if (!prescription.dosage || prescription.dosage.trim().length < 1) {
    errors.push('Dosage is required.');
  }
  if (Number(prescription.refills) < 0 || Number(prescription.refills) > 5) {
    errors.push('Refills must be between 0 and 5.');
  }

  const isApproved = errors.length === 0;
  return { isApproved, errors };
}

export async function validatePrescriptionRequest(data) {
  await delay(400);
  const result = validatePrescription(data);
  const record = {
    id: prescriptions.length ? prescriptions.length + 1 : 1,
    ...data,
    refills: Number(data.refills) || 0,
    isApproved: result.isApproved,
    errors: result.errors,
    validatedAt: new Date().toISOString(),
  };
  prescriptions.push(record);
  return record;
}

export async function getPrescriptions() {
  await delay(200);
  return [...prescriptions];
}
