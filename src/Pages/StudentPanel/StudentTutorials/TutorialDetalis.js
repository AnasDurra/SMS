import React from "react";
import { Table, Typography, Row, Col, Descriptions, Space, Input, PageHeader } from "antd";
import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { SearchOutlined } from "@ant-design/icons";
import * as tutorialsActions from '../../../redux/tutorials/actions';
import { connect } from "react-redux";
import Spinner from "../../../Components/Spinner";

const TutorialDetails = (props) => {
    const navigate = useNavigate();
    const location = useLocation();
    const tutorials = props.tutorials;

    useEffect(() => {
        props.viewTutorial({
            id: location.state.id
    });
    }, []);

    let currentTutorial = location.state
        console.log(currentTutorial);
    

    return ( 
        (currentTutorial !==0 ?
            <div>
                <Row justify="space-around" align="middle">
                    <Col span={14}>
                        <PageHeader title={currentTutorial.name} onBack={() => navigate(-1)} />
                        <Descriptions bordered layout="vertical">
                                <Descriptions.Item span={3} label="Class">{currentTutorial.class.name}</Descriptions.Item>
                                <Descriptions.Item span={3} label="Subject">{currentTutorial.subject.name}</Descriptions.Item>
                                <Descriptions.Item span={3} label="Description">{currentTutorial.description}</Descriptions.Item>
                                <Descriptions.Item span={3} 
                                    label={currentTutorial.name} 
                                    labelStyle={{paddingLeft: "50%", color: "#7595a8"}}>
                                </Descriptions.Item>
                                <Descriptions.Item span={3}>
                                <video src={ "http://127.0.0.1:8000/tutorials/" + currentTutorial.file} type="video/mp4" controls/>
                                </Descriptions.Item>
                        </Descriptions>
                    </Col>
                </Row>
            </div>
        : <Spinner />)
    );
}

const mapStateToProps = state => {
    return {
        tutorials: state.tutorialsReducer.tutorials,
    }
}

const mapDispatchToProps = dispatch => {
    return {    
        viewTutorial: (payload) => {
            dispatch(
                tutorialsActions.viewTutorial(payload)
            )
        },
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(TutorialDetails);


