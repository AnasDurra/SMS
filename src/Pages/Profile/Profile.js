import React from "react";
import { Typography, Row, Col, Image, Upload, PageHeader, Card } from "antd";
import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { connect } from "react-redux";
import Spinner from "../../Components/Spinner";
import { HomeOutlined, PhoneOutlined, UserOutlined, NumberOutlined, EditOutlined, EyeOutlined, EyeInvisibleOutlined } from '@ant-design/icons';
import * as userActions from '../../redux/user/actions';
import EditProfileModal from "./EditProfileModal";

function Profile(props) {
    const navigate = useNavigate();
    const location = useLocation();
    const user = props.user;
    const currentUser = user.data;
    const [isUpdateModalVisible, setIsUpdateModalVisible] = useState(false);
    const [recordToUpdate, setRecordToUpdate] = useState(null);

    const [passwordVisible, setPasswordVisible] = useState(0);

    const onUpdate = (values) => {
        props.updateUser({
            id: recordToUpdate.id,
            username: values.username,
            password: values.password
        });
        setIsUpdateModalVisible(false);
        props.userLogOut();
        navigate('/login');
    }

    return (
        <div>
            <Row justify="space-around">
                <Col>
                    <Card style={{ width: 800, padding: "20px" }} hoverable>
                        <Row>
                            <Col span={2}>
                                <EditOutlined
                                    style={{ paddingLeft: '670px', fontSize: "20px" }}
                                    onClick={() => {
                                        setRecordToUpdate(currentUser);
                                        setIsUpdateModalVisible(true);
                                    }}
                                />
                            </Col>
                        </Row>

                        <Row justify="space-around">
                            <Image
                                width={200}
                                preview={false}
                                style={{ borderRadius: "50%" }}
                                src="/profile2.jpg"
                            />
                        </Row>

                        <Row justify="space-around">
                            <PageHeader
                                title={
                                    <Typography.Title level={2}>
                                        {currentUser.name}
                                    </Typography.Title>
                                }
                            />
                        </Row>

                        <Row justify="space-around">
                            <div>
                                <Typography.Title
                                    level={5}
                                >
                                    <UserOutlined style={{ paddingRight: "10px" }} />
                                    User Name : {currentUser.username}
                                </Typography.Title>

                                <Row>
                                    <Typography.Title
                                        level={5}
                                    >
                                        <NumberOutlined style={{ paddingRight: "10px" }} />
                                        Password : {passwordVisible === 1 ? 
                                                    currentUser.password :
                                                    '****'}
                                    </Typography.Title>
                                    {passwordVisible === 0 ?
                                        <EyeOutlined
                                            style={{
                                                marginLeft: '18px',
                                                marginTop: '5px'
                                            }}
                                            onClick={() => setPasswordVisible(1)}
                                        />
                                        :
                                        <EyeInvisibleOutlined
                                            style={{
                                                marginLeft: '18px',
                                                marginTop: '5px'
                                            }}
                                            onClick={() => setPasswordVisible(0)}
                                        />
                                    }
                                </Row>

                                <Typography.Title
                                    level={5}
                                >
                                    <PhoneOutlined style={{ paddingRight: "10px" }} />
                                    Phone : {currentUser.phone_num}
                                </Typography.Title>

                                <Typography.Title
                                    level={5}
                                >
                                    <HomeOutlined style={{ paddingRight: "10px" }} />
                                    Address : {currentUser.address}
                                </Typography.Title>

                                <EditProfileModal
                                    visible={isUpdateModalVisible}
                                    onUpdate={onUpdate}
                                    onCancel={() => {
                                        setRecordToUpdate(null);
                                        setIsUpdateModalVisible(false);
                                    }}
                                    record={recordToUpdate}
                                />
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
        user: state.userReducer.user,
    }
}

const mapDispatchToProps = dispatch => {
    return {
        updateUser: (payload) => {
            dispatch(
                userActions.updateUser(payload)
            )
        },
        userLogOut: () => {
            dispatch(
                userActions.logOutUser()
            )
        },
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(Profile);