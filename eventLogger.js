exports.logEvent = (req, res, next) => {
    const log = {
        timestamp: new Date().toISOString(),
        method: req.method,
        path: req.path,
        user: req.user?.id || 'Anonymous'
    };
    console.log(`[EVENT_CAPTURE]:`, log);
    // 'system_logs'
    next();
};
