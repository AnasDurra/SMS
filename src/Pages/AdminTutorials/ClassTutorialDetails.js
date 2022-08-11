import { Button, Col, Descriptions, PageHeader, Row } from "antd";
import React, { useEffect } from "react";
import { connect } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import DeleteConfirm from "../../Components/DeleteConfirm";
import Spinner from "../../Components/Spinner";
import * as tutorialsActions from '../../redux/tutorials/actions';

function ClassTutorialsDetails(props) {
    const location = useLocation();
    const navigate = useNavigate();

    let currentTutorial = location.state;

    useEffect(() => {
        props.viewTutorial({
            id: location.state.id
        });
    }, []);

    const handleDelete = (record) => {
        props.deleteTutorial({
            id: record
        })
        navigate(-1);
        // window.location.reload(true);
    }

    return (
        // (currentTutorial !== 0 ?
            <div>
                <Row>
                    <Col offset={2} span={14}>
                        <PageHeader title={currentTutorial.name} onBack={() => navigate(-1)} />
                        <Descriptions bordered layout="vertical">
                            <Descriptions.Item span={3}>
                                <video src={"http://127.0.0.1:8000/tutorials/" + currentTutorial.file} controls width={800} />
                            </Descriptions.Item>
                            <Descriptions.Item span={3} label="Class">{currentTutorial.class.name}</Descriptions.Item>
                            <Descriptions.Item span={3} label="Subject">{currentTutorial.subject.name}</Descriptions.Item>
                            <Descriptions.Item span={3} label="Description">{currentTutorial.description}</Descriptions.Item>
                        </Descriptions>
                        <div style={{ height: '50px' }}></div>
                        <DeleteConfirm confirm={() => handleDelete(currentTutorial.id)}>
                            <Button
                                style={{
                                    position: 'absolute',
                                    right: '-200px',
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
            // : <Spinner />)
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

export default connect(mapStateToProps, mapDispatchToProps)(ClassTutorialsDetails);