const checkAdmin = (req, res, next)=>{
    const role = req.query.role;

    if(role != "admin"){
        return res.status(403).json({
            status: false,
            message: "not authorised"
        })
    }
    next()
}

export default checkAdmin;