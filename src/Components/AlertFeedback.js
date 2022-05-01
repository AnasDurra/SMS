import { Alert } from "antd";
import React from "react";

export default function AlertFeedback(props) {
    return (
        <Alert
            showIcon
            closable
            message={props.message}
            type="error"
        />
    );
}