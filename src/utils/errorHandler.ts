/**
 * Use this error when the request is not able to reach the server,
 * means there is no response
 */
class NetwokError extends Error{
    constructor(message:string){
        super(message);
        this.name = "NetworkError";
    }
}

class DataError extends Error{
    constructor(message:string){
        super(message);
        this.name = "DataError";
    }
}

/**
 * Use this error when you recieve response with errorcode
 */
class HttpError extends Error{
    constructor(message:string){
        super(message);
        this.name = "HttpError";
    }
}

