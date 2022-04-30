import React from "react";
import { Descriptions, Badge } from 'antd';

function StudentDetails() {
    return (
        <div>
            <Descriptions title="Student Info" layout="vertical" bordered>
                <Descriptions.Item span={3} label="Student Name">Sample</Descriptions.Item>
                <Descriptions.Item span={3} label="Class Name">Sample</Descriptions.Item>
                <Descriptions.Item span={4} label="Address">Sample</Descriptions.Item>
                <Descriptions.Item span={4} label="Phone Number">9999999999</Descriptions.Item>
            </Descriptions>
        </div>
    );
}

export default StudentDetails;