const logger = (req, res, next) => {
    console.log("Request received");

    console.log("Method:", req.method);
    console.log("URL:", req.url);
    console.log("Time:", new Date().toISOString());

    next();
};

export default logger;


