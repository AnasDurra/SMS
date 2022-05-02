import React from "react";
import { Popconfirm } from "antd";
import { QuestionCircleOutlined } from "@ant-design/icons";

export default function DeleteConfirm (props) {
    return(
        <Popconfirm 
            title="Are You Sure You Want To Delete?"  
            onConfirm={props.confirm}
            placement="bottomRight"
            okText="Yes"
            icon= {<QuestionCircleOutlined style={{color: '#FF4C4C'}} />}
        >
            {props.children}
        </Popconfirm>
    );
}