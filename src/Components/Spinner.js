import { Spin } from "antd";
import React from "react";

export default function Spinner() {
    return (
        <Spin
            size="large"
            style={{
                textAllign: 'center',
                height: '600px',
                paddingTop: '250px',
                paddingLeft: '600px'
            }}
        />
    );
}