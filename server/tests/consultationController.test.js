const test = require('node:test');
const assert = require('node:assert/strict');

const { buildConsultationInsertPayload } = require('../controllers/consultationController');

test('buildConsultationInsertPayload skips columns that do not exist in the table', () => {
    const payload = buildConsultationInsertPayload(
        ['consultation_no', 'appointment_id', 'patient_name', 'status'],
        {
            consultationNo: 'CON-123',
            appointment_id: 7,
            patient_name: 'Jane Doe',
            phone: '0712345678',
            age: 32,
            doctor_name: 'Dr Smith',
            diagnosis: 'Flu',
            treatment_plan: 'Rest',
            doctor_notes: 'Monitor',
            follow_up_date: null
        }
    );

    assert.match(payload.query, /INSERT INTO consultations/);
    assert.match(payload.query, /consultation_no/);
    assert.match(payload.query, /appointment_id/);
    assert.match(payload.query, /patient_name/);
    assert.match(payload.query, /status/);
    assert.doesNotMatch(payload.query, /age/);
    assert.deepEqual(payload.values, ['CON-123', 7, 'Jane Doe', 'Completed']);
});
