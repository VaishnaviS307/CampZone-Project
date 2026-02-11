module.exports = func => {        //this fun is replacement of try and catch just wrap the function around route
    return (req, res, next) => {
        func(req, res, next).catch(next)
    }

}