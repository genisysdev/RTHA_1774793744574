const Chat = require('./ChatModel');
const { sqlDB } = require('./db');
const { generateContentStream } = require('./consultationService');

exports.streamConsultation = async (req, res) => {
    const { patientId, text } = req.body;

    try {
        const [rows] = await sqlDB.execute(
            'SELECT history FROM patients WHERE patient_id = ?',
            [patientId]
        );

        const medicalHistory = rows[0]?.medical_history || "No history available";

        res.setHeader('Content-Type', 'text/plain');
        res.setHeader('Transfer-Encoding', 'chunked');

        const doctorStream = generateContentStream(medicalHistory, text);
        let fullResponse = "";

        for await (const chunk of doctorStream) {
            fullResponse += chunk;
            res.write(chunk);
        }

        res.end();

        await Chat.findOneAndUpdate(
            { patientId },
            {
                $push: {
                    messages: [
                        { role: 'user', content: text },
                        { role: 'doctor', content: fullResponse }
                    ]
                }
            },
            { upsert: true, new: true }
        );

        console.log(`[EVENT_CAPTURE]: Consultation saved for ${patientId}`);

    } catch (error) {
        console.error("Controller Error:", error);
        if (!res.headersSent) {
            res.status(500).send("AI Processing Failed");
        }
    }
};