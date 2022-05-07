import React, { useEffect } from "react";
import { Descriptions, Button } from 'antd';
import { useLocation, useNavigate } from "react-router-dom";
import { connect } from "react-redux";
import * as studentActions from './../../redux/Students/actions';
import DeleteConfirm from "../../Components/DeleteConfirm";
import Spinner from '../../Components/Spinner';

function StudentDetails(props) {

    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        props.getStudents();
    }, [])
    
    let allStudents = [];
    if(props.students) {
        allStudents = props.students;
    }

    let currentStudent = null;
    currentStudent = allStudents.find(s => s.id === location.state.id);

    const handleDelete = (id) => {
        props.deleteStudent({
            id: id
        });
        navigate('/students');
    }

    return (
        (currentStudent ?
            <div>
                <Descriptions title="Student Info : " layout="vertical" bordered>
                    <Descriptions.Item span={3} label="Student Name">{currentStudent.name}</Descriptions.Item>
                    <Descriptions.Item span={3} label="Class Name">{currentStudent.class.name}</Descriptions.Item>
                    <Descriptions.Item span={3} label="Address">{currentStudent.address}</Descriptions.Item>
                    <Descriptions.Item span={3} label="Phone Number">{currentStudent.phone_num}</Descriptions.Item>
                </Descriptions>

                <div style={{ height: '30px' }}></div>
                <Button
                    style={{ position: 'absolute', right: '240px', width:'80px' }}
                    type="primary"
                    onClick={() => 
                        navigate('/student/' + currentStudent.id + '/edit', 
                        {state: currentStudent}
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
                            borderColor:'#ff4c4c', 
                        }}
                        type="primary"
                    >
                        Delete Student
                    </Button>
                </DeleteConfirm>
                <div style={{ height: '90px' }}></div>
            </div> 
        : <Spinner /> )
    );
}

const mapStateToProps = state => {
    return {
        classes: state.classesReducer.classes,
        students: state.studentsReducer.students,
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
        }
    }

}

export default connect(mapStateToProps, mapDispatchToProps)(StudentDetails);