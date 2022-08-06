import React from "react";
import { Button, Typography, Row, Col, Descriptions, Space, Input, PageHeader } from "antd";
import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { SearchOutlined } from "@ant-design/icons";
import * as tutorialsActions from '../../../redux/tutorials/actions';
import { connect } from "react-redux";
import Spinner from "../../../Components/Spinner";
import DeleteConfirm from "../../../Components/DeleteConfirm";

function TeacherTutorialDetalis(props) {
    const navigate = useNavigate();
    const location = useLocation();
    const tutorials = props.tutorials;

    useEffect(() => {
        props.viewTutorial({
            id: location.state.id
    });
    }, []);

    let currentTutorial = location.state

    const handleDelete = (record) => {
        props.deleteTutorial({
            id: record
        })
        navigate('/tutorials');
        window.location.reload(true);
    }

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
                        <div style={{ height: '50px' }}></div>
                        <Button
                        style={{ position: 'absolute', right: '140px', width: '80px' }}
                        type="primary"
                        onClick={() =>
                            navigate('/tutorial/edit/' + currentTutorial.id, { state: currentTutorial })
                        }
                        >
                            Edit
                        </Button>
                        
                        <DeleteConfirm confirm={() => handleDelete(currentTutorial.id)}>
                        <Button
                            style={{
                                position: 'absolute',
                                right: '0px',
                                background: '#ff4c4c',
                                borderColor: '#ff4c4c',
                            }}
                            type="primary"
                        >
                            Delete Tutorial
                        </Button>
                    </DeleteConfirm>
                    <div style={{ height: '80px' }}></div>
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
        deleteTutorial: (payload) => {
            dispatch(
                tutorialsActions.deleteTutorial(payload)
            )
        },
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(TeacherTutorialDetalis);




