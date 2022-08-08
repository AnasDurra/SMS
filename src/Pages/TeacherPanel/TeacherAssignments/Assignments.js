import React, { useEffect } from "react";
import { Button, Space, Card, List, Row, Col, Empty, Typography } from 'antd';
import { useNavigate, useLocation } from "react-router-dom";
import * as actions from '../../../redux/assignments/actions';
import { connect } from "react-redux";
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';
import Spinner from "../../../Components/Spinner";

function Assignments(props) {
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const user = props.user;
        props.getAssignments({
            teacher_id: user.data.id,
        });
    }, []);

    const assignments = props.assignments;

    console.log(assignments);

    const toEdit = (record) => {
        navigate('/assignment/' + record.id + '/edit', { state: record });
    }

    const deleteAssignment = (id) => {
        props.deleteAssignment({
            id: id
        })
    }

    return (
        (assignments.length !== 0 ?
            <div>
                <Row>
                    <Col>
                        <List
                            grid={{
                                gutter: 16,
                            }}
                            dataSource={assignments ?? []}
                            renderItem={(item) => (
                                <List.Item>
                                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <Card
                                            style={{ minWidth: 200 }}
                                            actions={[
                                                <EditOutlined key="edit" onClick={e => toEdit(item)} />,
                                                <DeleteOutlined key="ellipsis" onClick={e => deleteAssignment(item.id)} />,
                                            ]}
                                            hoverable
                                            title={
                                                <Row>
                                                    {/* <Typography>{item.title + ' (' + item.classroom.name + ')'}</Typography> */}
                                                    <Typography>{item.title}</Typography>
                                                    <Col offset={9}>
                                                        <Typography style={{ fontSize: '12px', marginLeft: '60px', marginTop: '5px' }} >{item.date}</Typography>
                                                    </Col>
                                                    <Col span={24}>
                                                        <Typography>{'Classroom: ' + item.classroom.name}</Typography>
                                                    </Col>
                                                </Row>
                                            }>
                                            {item.content}
                                        </Card>
                                    </div>
                                </List.Item>
                            )}
                        />
                    </Col>
                </Row>
                <Row>
                    {/* <Col>
                    <div style={{ height: '40px' }}></div>
                        <Button
                            type="primary"
                            style={{
                                position: 'absolute',
                                width: '150px',
                            }}
                            onClick={() => navigate('/assignments/create')}
                        >Add Assignment</Button>
                    <div style={{ height: '200px' }}></div>
                </Col> */}
                </Row>
                <div style={{ height: '400px' }}></div>
            </div>
            : <Empty
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                imageStyle={{
                    height: 60,
                }}
            >
                <Button type="primary"
                    onClick={() => navigate('/assignments/create')}
                >Add Assignment</Button>
            </Empty>)
    );
}

const mapStateToProps = state => {
    return {
        assignments: state.assignmentsReducer.assignments,
        user: state.userReducer.user,
    }
}

const mapDispatchToProps = dispatch => {
    return {
        getAssignments: (payload) => {
            dispatch(
                actions.getAssignments(payload)
            )
        },
        deleteAssignment: (payload) => {
            dispatch(
                actions.deleteAssignment(payload)
            )
        },
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(Assignments);