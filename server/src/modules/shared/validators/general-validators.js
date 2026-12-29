function notEmpty(data, dataName){
    if(data){
        if(typeof data == "object"){
            return 
        }   
        if(data.trim()){
            return
        }
    }
    
    const err = new Error(dataName + " is required.");
    err.status = 400;
    
    throw err;
}

function minLengthValidation(data, min, dataName){
    if(data.length < min){
        const err = new Error(dataName + " must be at least " + min + " characters length.");
        err.status = 422;

        throw err;
    }

    return
}

module.exports = {
    notEmpty,
    minLengthValidation
}