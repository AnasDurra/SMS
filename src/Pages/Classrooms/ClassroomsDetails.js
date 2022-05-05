import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { connect } from "react-redux";
import { Button, Descriptions, Table } from "antd";
import DeleteConfirm from "../../Components/DeleteConfirm";
import * as classActions from '../../redux/classes/actions';
import * as classRoomsActions from './../../redux/classrooms/actions';

const columns = [
    {
        title: 'Subject',
        dataIndex: 'subject_name',
        key: 'parentName',
        sorter: (a, b) => a.name.length - b.name.length,
        sortDirections: ['ascend', 'descend', 'ascend']
    },
    {
        title: 'Teacher',
        dataIndex: 'phone_num',
        key: 'phoneNumber',
        sorter: (a, b) => a.name.length - b.name.length,
        sortDirections: ['ascend', 'descend', 'ascend']
    }
];


function ClassroomsDetails(props) {

    useEffect(() => {
        props.getClasses();
    }, [])

    const location = useLocation();
    const navigate = useNavigate();

    const classes = props.classes;
    const currentClassroom = location.state;
    let roomClass = null; //the actual class
    if (classes) {
        roomClass = classes.find(c => c.id === currentClassroom.class_id);
    }

    const handleDelete = (id) => {
        console.log(id);
        props.deleteClassroom({
            id: id
        });
        navigate('/classrooms');
    }

    return (
        (currentClassroom && classes.length !== 0 ?
            <div>
                <Descriptions title="Classroom Info : " layout="vertical" bordered>
                    <Descriptions.Item span={3} label="Classroom Name">{currentClassroom.name}</Descriptions.Item>
                    <Descriptions.Item span={3} label="Class">{roomClass.name}</Descriptions.Item>
                    <Descriptions.Item span={3} label="Capacity">{currentClassroom.capacity}</Descriptions.Item>
                    <Descriptions.Item span={3} label="Subjects-Teachers">
                        <Table
                            rowKey="id" 
                            columns={columns} 
                            dataSource={currentClassroom.teacher_subject ?? []} />
                    </Descriptions.Item>
                </Descriptions>

                <div style={{ height: '30px' }}></div>
                <Button
                    style={{ position: 'absolute', right: '240px', width: '80px' }}
                    type="primary"
                    onClick={() =>
                        navigate('/classroom/' + currentClassroom.id + '/edit',
                            { state: currentClassroom }
                        )
                    }
                >
                    Edit
                </Button>
                <DeleteConfirm confirm={() => handleDelete(currentClassroom.id)}>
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
            : null)
    );
}

const mapStateToProps = state => {
    return {
        classrooms: state.classroomsReducer.classrooms,
        classes: state.classesReducer.classes,
    }
}

const mapDispatchToProps = dispatch => {
    return {
        getClasses: () => {
            dispatch(
              classActions.getClasses()
            )
        },
        deleteClassroom: (payload) => {
            dispatch(
                classRoomsActions.deleteClassroom(payload)
            )
        }
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(ClassroomsDetails);