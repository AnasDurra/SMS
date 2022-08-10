import { PageHeader, Table, Row, Col, Image } from "antd";
import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import Calender from '../ParentPanel/ParentHome/Events';
//import * as studentsAction from '../../../redux/Students/actions';
import { useNavigate } from "react-router-dom";

function StudentHome() {
    return ( 
        <div>
            <Row style={{ padding: '20px 40px' }}>
                <Col span={16}>
                    <Calender />
                </Col>
                {/* <div style={{ height: '40px' }}></div> */}
                <Col>
                <Image
                    preview={false}
                    width={450}
                    src="/Calendar-pana.png"
                />
                </Col>
            </Row>
        </div>
    );
}

export default StudentHome;