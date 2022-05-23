import React, {useEffect} from "react";
import { Button, Space, Card, List, Row, Col, Empty } from 'antd';
import { useNavigate, useLocation } from "react-router-dom";
import * as actions from '../../../redux/assignments/actions';
import { connect } from "react-redux";
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';
import Spinner from "../../../Components/Spinner";
import * as assignmentActions from '../../../redux/assignments/actions';
import * as teacherClassroomActions from '../../../redux/teacherClassrooms/actions';
import * as teacherActions from '../../../redux/teachers/actions';

function Assignments(props) {
    const navigate = useNavigate();
    
    useEffect(() => {
        const user = props.user;
        props.getAssignments({
            teacher_id: user.data.id
        });
    }, []);

    const assignments = props.assignments;

    return ( 
        (assignments !== 0 ?
        <div>
            <List
                grid={{
                    gutter: 16,
                    xs: 1,
                    sm: 2,
                    md: 4,
                    lg: 4,
                    xl: 6,
                    xxl: 3,
                }}
                dataSource={assignments ?? []}
                renderItem={(item) => (
                    <List.Item>
                        <Card 
                        extra={ 
                            <Space>
                                <EditOutlined />
                                <DeleteOutlined />
                            </Space>
                        }
                        hoverable
                        title={item.title}>{item.content}
                        </Card>
                    </List.Item>
                )}
            />
            <div style={{ height: '40px' }}></div>
                <Button
                    type="primary"
                    style={{
                        position: 'absolute',
                        width: '150px'
                    }}
                    onClick={() => navigate('/assignments/create')}
                >Add Assignment</Button>
            <div style={{ height: '200px' }}></div>
        </div>
        : <Empty
        image={Empty.PRESENTED_IMAGE_SIMPLE} 
        imageStyle={{
            height: 60,
        }}
        >
        <Button type="primary"
        onClick={() => navigate('/assignments/create')}
        >Create Now</Button>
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
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(Assignments);