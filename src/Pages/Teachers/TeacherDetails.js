import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { connect } from "react-redux";
import * as teacherActions from './../../redux/teachers/actions';
import * as subjectActions from './../../redux/subjects/actions';
import { Button, Descriptions, PageHeader, Table } from "antd";
import DeleteConfirm from './../../Components/DeleteConfirm';
import * as archiveActions from '../../redux/archive/actions';

const columns = [
    {
        title: 'Subject Name',
        dataIndex: 'name',
        key: 'parentName',
        sorter: (a, b) => a.name.length - b.name.length,
        sortDirections: ['ascend', 'descend', 'ascend'],
    },
];


function TeacherDetails(props) {
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        props.getSubjects();
        props.check();
    }, [])

    let allSubjects = [];
    if (props.subjects) {
        allSubjects = props.subjects;
    }

    let allTeachers = [];
    if (props.teachers) {
        allTeachers = props.teachers;
    }

    let currentTeacher = null;
    currentTeacher = allTeachers.find(s => s.id === location.state.id);
    let currentTeacherSubjectsIds = currentTeacher.teacher.subjects.map(s => s.id);

    let teacherSubjects = allSubjects.filter(s => currentTeacherSubjectsIds.includes(s.id));

    const handleDelete = (id) => {
        props.deleteTeacher({
            id: id
        });
        navigate('/teachers');
    }


    return (
        (currentTeacher && allSubjects ?
            <div>
                <PageHeader onBack={() => navigate(-1)} title="Teacher Info :" />
                <Descriptions layout="vertical" bordered>
                    <Descriptions.Item span={3} label="Teacher Name">{currentTeacher.name}</Descriptions.Item>
                    <Descriptions.Item span={3} label="Address">{currentTeacher.address}</Descriptions.Item>
                    <Descriptions.Item span={3} label="Phone Number">{currentTeacher.phone_num}</Descriptions.Item>
                    <Descriptions.Item span={3} label="Subjects">
                        <Table
                            showHeader={false}
                            rowKey="id"
                            style={{ width: '70%', }}
                            columns={columns}
                            dataSource={teacherSubjects ?? []}
                            pagination={false}
                        />
                    </Descriptions.Item>

                    <Descriptions.Item span={3} label="Username">{currentTeacher.username}</Descriptions.Item>
                    <Descriptions.Item span={3} label="Password">{currentTeacher.password}</Descriptions.Item>

                </Descriptions>

                <div style={{ height: '30px' }}></div>
                {props.checkYear ? props.checkYear.result == 1 ?
                    <Button
                        style={{ position: 'absolute', right: '240px', width: '80px' }}
                        type="primary"
                        onClick={() =>
                            navigate('/teacher/' + currentTeacher.id + '/edit',
                                { state: currentTeacher }
                            )
                        }
                    >
                        Edit
                    </Button>
                    : null : null}
                {props.checkYear ? props.checkYear.result == 1 ?
                    <DeleteConfirm confirm={() => handleDelete(currentTeacher.id)}>
                        <Button
                            style={{
                                position: 'absolute',
                                right: '100px',
                                background: '#ff4c4c',
                                borderColor: '#ff4c4c',
                            }}
                            type="primary"
                        >
                            Delete Teacher
                        </Button>
                    </DeleteConfirm>
                    : null : null}
                <div style={{ height: '50px' }}></div>
            </div>
            : null)
    );
}

const mapStateToProps = state => {
    return {
        classes: state.classesReducer.classes,
        teachers: state.teachersReducer.teachers,
        subjects: state.subjectsReducer.subjects,
        checkYear: state.archiveReducer.check,
    }
}

const mapDispatchToProps = dispatch => {
    return {
        getTeachers: () => {
            dispatch(
                teacherActions.getTeachers()
            )
        },
        deleteTeacher: (payload) => {
            dispatch(
                teacherActions.deleteTeacher(payload)
            )
        },
        getSubjects: () => {
            dispatch(
                subjectActions.getSubjects()
            )
        },
        check: () => {
            dispatch(
                archiveActions.checkActiveYear()
            )
        }
    }

}

export default connect(mapStateToProps, mapDispatchToProps)(TeacherDetails);