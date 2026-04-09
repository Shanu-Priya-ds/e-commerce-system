/**
 * Use this error when the request is not able to reach the server,
 * means there is no response
 */
export class NetwokError extends Error{
    constructor(message:string){
        super(message);
        this.name = "NetworkError";
    }
}

export class DataError extends Error{
    constructor(message:string){
        super(message);
        this.name = "DataError";
    }
}

/**
 * Use this error when you recieve response with errorcode
 */
export class HttpError extends Error{
    status: number;

    constructor(message:string, status:number){
        super(message);
        this.name = "HttpError";
        this.status = status;
    }
}

export function handleError(error:any){
    if(error instanceof NetwokError){
        console.error("Network Error:", error.message);
    }else if(error instanceof DataError){
        console.error("Data Error:", error.message);
    }else if(error instanceof HttpError){
        console.error(`HTTP Error ${error.status}: ${error.message}`);
    }else{
        console.error("Unkonwn Error:", error.message ? error.message : error);
    }
}
