import { message } from "antd";

export const handleResponse = (msg) => {
    message.success({
        content: msg + ' Successfully',
        style: {
            marginTop: '10vh'
        },
    })
}

export const handleError = (error) => {
    let msg = '';
    let statusCode = error.response.status;

    if(error.response) {
        msg = 'Task Can\'t Be Completed';
        if(statusCode === 400){
            msg = 'Please Check Your Information'
        }
        if(statusCode === 401) {
            msg = 'Unauthorized'
        }
    }
    else {
        msg = 'Network Error'
    }

    message.error({
        content: msg,
        style: {
            marginTop: '10vh'
        },
    });
}