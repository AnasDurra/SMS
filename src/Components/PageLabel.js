import React from "react";
import { Typography, Divider } from "antd";

export default function PageLabel (props) {
    return (
        <div>
            <Typography style={{ fontSize: '40px' }}>{props.name}</Typography>
            <Divider />
        </div>
    );
}