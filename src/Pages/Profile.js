import React from "react";
import { Typography, Row, Col, Image, Upload, PageHeader, Card } from "antd";
import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { connect } from "react-redux";
import Spinner from "../Components/Spinner";
import { HomeOutlined, PhoneOutlined, UserOutlined, NumberOutlined, EditOutlined} from '@ant-design/icons';
import * as AdminActions from '../redux/admins/actions';
import * as teacherActions from '../redux/teachers/actions';
import * as studnetActions from '../redux/Students/actions';
import * as parentActions from '../redux/parents/actions';

function Profile(props) {
    const navigate = useNavigate();
    const location = useLocation();
    const user = props.user;
    const admins = props.admins;
    const teachers = props.teachers; 
    const students = props.students;
    const parents = props.parents;

    console.log(user.data);

    useEffect(() => {
        props.getAdmins();
        props.getTeachers();
        props.getStudents();
        props.getParents();
    }, []);
    
    const changeName = (name) => {
        // if (name == currentClass.name) {
        //     console.log(name);
        // } else {
        //     //props.updateClassName({ id: location.state.id, name: name });
        // }
    };

    return ( 
        <div>
            <Row justify="space-around">
                <Col>
                    <Card style={{ width: 800, padding: "20px" }} hoverable>
                        <Row justify="space-around">
                            <Upload
                            name="avatar"
                            className="avatar-uploader"
                            showUploadList={false}
                            >
                                <Image
                                    width={200}
                                    preview={false}
                                    style={{ borderRadius: "50%"}}
                                    src="https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png"
                                />
                            </Upload>
                        </Row>

                        <Row justify="space-around">
                            <PageHeader
                                title={
                                    <Typography.Title level={2}>
                                        Juman Dukmak
                                    </Typography.Title>
                                } 
                            />
                        </Row>

                        <Row justify="space-around" style={{paddingRight: "60px"}}>
                            <div>
                                <Typography.Title 
                                level={5}
                                editable={{
                                    onChange: changeName,
                                    tooltip: 'click to edit user name',
                                    icon: <EditOutlined style={{ fontSize: '13px' }} />
                                }}
                                >
                                    <UserOutlined style={{paddingRight: "10px"}}/>
                                    User Name
                                </Typography.Title>

                                <Typography.Title 
                                level={5}
                                editable={{
                                    onChange: changeName,
                                    tooltip: 'click to edit password',
                                    icon: <EditOutlined style={{ fontSize: '13px' }} />
                                }}
                                >
                                    <NumberOutlined style={{paddingRight: "10px"}}/>
                                    Password
                                </Typography.Title>

                                <Typography.Title 
                                level={5}
                                >
                                    <PhoneOutlined style={{paddingRight: "10px"}}/>
                                    Phone
                                </Typography.Title>

                                <Typography.Title 
                                level={5}
                                >
                                    <HomeOutlined  style={{paddingRight: "10px"}}/>
                                    Address
                                </Typography.Title>
                            </div>
                        </Row>
                    </Card>
                </Col>
            </Row>
        </div>
    );
}

const mapStateToProps = state => {
    return {
        admins: state.adminsReducer.admins,
        teachers: state.teachersReducer.teachers,
        students: state.studentsReducer.students,
        parents: state.parentsReducer.parents,
        user: state.userReducer.user,
    }
}

const mapDispatchToProps = dispatch => {
    return {
        getAdmins: () => {
            dispatch(
                AdminActions.getAdmins()
            )
        },
        getTeachers: () => {
            dispatch(
                teacherActions.getTeachers()
            )
        },
        getStudents: () => {
            dispatch(
                studnetActions.getStudents()
            )
        },
        getParents: () => {
            dispatch(
                parentActions.getParents()
            )
        },
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(Profile);