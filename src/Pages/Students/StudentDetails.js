import React, { useEffect } from "react";
import { Descriptions, Button, Table, Row, Col, Typography, Divider } from 'antd';
import { useLocation, useNavigate } from "react-router-dom";
import { connect } from "react-redux";
import * as studentActions from './../../redux/Students/actions';
import * as absentsActions from './../../redux/absents/actions';
import * as parentsActions from '../../redux/parents/actions';
import DeleteConfirm from "../../Components/DeleteConfirm";
import Spinner from '../../Components/Spinner';
import { DeleteOutlined } from "@ant-design/icons";


function StudentDetails(props) {

    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        props.getStudents();
        props.getParents();
    }, [])

    let allStudents = [];
    if (props.students) {
        allStudents = props.students;
    }

    let currentStudent = null;
    currentStudent = allStudents.find(s => s.id === location.state.id);

    console.log(currentStudent);

    const handleDelete = (id) => {
        props.deleteStudent({
            id: id
        });
        navigate('/students');
    }

    const handleDeleteAbsent = (id) => {
        props.deleteAbsent({
            id: id
        });
        setTimeout(() => window.location.reload(true), 500);
    }

    const handleJustifyAbsent = (id) => {
        props.justifyAbsent({
            id: id
        });
        setTimeout(() => window.location.reload(true), 500);
    }

    const absentsColumns = [
        {
            title: 'Unjustified',
            dataIndex: 'date',
            key: 'absentDate',
            //   render: (record) => {
            //       console.log(record);
            //       return( record.is_justified === 0 ?
            //         <Typography>
            //             {record.date}
            //         </Typography>
            //     : null);
            //   }
        },
        {
            title: 'Actions',
            key: 'absentDelete',
            width: '30%',
            render: (record) => (
                <div>
                    <DeleteOutlined
                        style={{ paddingLeft: '5px' }}
                        onClick={() => handleDeleteAbsent(record.id)} />
                    <Button
                        style={{ marginLeft: '8px' }}
                        size="small"
                        onClick={() => handleJustifyAbsent(record.id)}
                    >
                        Justify
                    </Button>
                </div>
            )
        },
    ];

    const absentsColumnsJ = [
        {
            title: 'Justified',
            dataIndex: 'date',
            key: 'absentDate',
        },
        {
            title: 'Actions',
            key: 'absentDelete',
            width: '25%',
            render: (record) => (
                <DeleteOutlined
                    style={{ paddingLeft: '20px' }}
                    onClick={() => handleDeleteAbsent(record.id)} />
            )
        },
    ];

    const parents = props.parents;
    let studentParent = null;

    if (parents && currentStudent) {
        studentParent = parents.find(p => p.id === currentStudent.parent.user_id);
    }

    console.log(studentParent);

    return (
        (currentStudent && studentParent ?
            <div>
                <Descriptions title="Student Info : " layout="vertical" bordered>
                    <Descriptions.Item span={3} label="Student Name">{currentStudent.name}</Descriptions.Item>
                    <Descriptions.Item span={3} label="Class Name">{currentStudent.class.name}</Descriptions.Item>
                    <Descriptions.Item span={3} label="Address">{currentStudent.address}</Descriptions.Item>
                    <Descriptions.Item span={3} label="Phone Number">{currentStudent.phone_num}</Descriptions.Item>
                    <Descriptions.Item span={3} label="Absents">
                        <Row>
                            <Col span={8}>
                                <Table
                                    rowKey="id"
                                    dataSource={currentStudent.student.absents ?? []}
                                    columns={absentsColumns}
                                    pagination={false}
                                // style={{ width: '30%' }}
                                />
                            </Col>
                            <Col offset={1} span={8} >
                                <Table
                                    rowKey="id"
                                    dataSource={currentStudent.student.absents_j ?? []}
                                    columns={absentsColumnsJ}
                                    pagination={false}
                                // style={{ width: '30%' }}
                                />
                            </Col>
                        </Row>
                    </Descriptions.Item>

                    <Descriptions.Item span={3} label="Username">{currentStudent.username}</Descriptions.Item>
                    <Descriptions.Item span={3} label="Password">{currentStudent.password}</Descriptions.Item>

                    <Descriptions.Item span={3} label={
                        <Row>
                            <Typography>
                                Parent Name
                            </Typography>
                            <Button 
                                style={{ marginLeft: '15px' }} 
                                size="small"
                                onClick={() => navigate('/parents/' + studentParent.id, { state: studentParent })}
                            >
                                Show Parent
                            </Button>
                        </Row>
                    }>
                        <Typography>
                            {studentParent.name}
                        </Typography>
                    </Descriptions.Item>

                </Descriptions>

                <Divider />

                <Button
                    style={{ position: 'absolute', right: '240px', width: '80px' }}
                    type="primary"
                    onClick={() =>
                        navigate('/student/' + currentStudent.id + '/edit',
                            { state: currentStudent }
                        )
                    }
                >
                    Edit
                </Button>
                <DeleteConfirm confirm={() => handleDelete(currentStudent.id)}>
                    <Button
                        style={{
                            position: 'absolute',
                            right: '100px',
                            background: '#ff4c4c',
                            borderColor: '#ff4c4c',
                        }}
                        type="primary"
                    >
                        Delete Student
                    </Button>
                </DeleteConfirm>
                <div style={{ height: '50px' }}></div>
            </div>
            : <Spinner />)
    );
}

const mapStateToProps = state => {
    return {
        classes: state.classesReducer.classes,
        students: state.studentsReducer.students,
        parents: state.parentsReducer.parents,
    }
}

const mapDispatchToProps = dispatch => {
    return {
        deleteStudent: (paylaod) => {
            dispatch(
                studentActions.deleteStudent(paylaod)
            )
        },
        getStudents: () => {
            dispatch(
                studentActions.getStudents()
            )
        },
        deleteAbsent: (paylaod) => {
            dispatch(
                absentsActions.deleteAbsent(paylaod)
            )
        },
        justifyAbsent: (paylaod) => {
            dispatch(
                absentsActions.justifyAbsent(paylaod)
            )
        },
        getParents: () => {
            dispatch(
                parentsActions.getParents()
            )
        }
    }

}

export default connect(mapStateToProps, mapDispatchToProps)(StudentDetails);