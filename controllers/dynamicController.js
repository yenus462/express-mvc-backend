// Returns dynamic data: current time
exports.getTime = (req, res) => {
    const currentTime = new Date().toLocaleString();
    res.json({ time: currentTime });
};

// Accepts JSON input and returns it back
exports.echoData = (req, res) => {
    const data = req.body;

    // Optional: simple validation
    if (!data || Object.keys(data).length === 0) {
        return res.status(400).json({ error: "JSON body is required" });
    }

    res.json({ receivedData: data });
};
