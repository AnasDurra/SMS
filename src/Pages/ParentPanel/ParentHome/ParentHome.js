import { PageHeader, Table } from "antd";
import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import Calender from './Events';
import * as studentsAction from '../../../redux/Students/actions';
import { useNavigate } from "react-router-dom";

const columns = [
    {
        title: 'Name',
        dataIndex: 'name',
        key: 'childName',
        width: '20%',
    },
];

function HomeParent(props) {
    const user = props.user;
    const navigate = useNavigate();
    const [cursor, setCursor] = useState('pointer');

    useEffect(() => {
        props.getStudents();
    }, []);

    let studentsIndex = [];
    let students = [];
    user.data.parent.students.map(s => {
        studentsIndex = studentsIndex.concat(s.user_id);
    });

    if (props.students && props.students.length) {
        students = students.concat(
            props.students.find(s => studentsIndex.includes(s.id))
        );
    }


    const toDetails = (record) => {
        navigate('/parent/child/' + record.id, { state: record })
    }

    const changeCursor = () => {
        setCursor(prevState => {
            if (prevState === 'pointer') {
                return;
            }
            return 'pointer';
        });
    }

    return (
        (students.length ?
            <div>
                <Calender />
                <div style={{ height: '30px' }}></div>
                <PageHeader title='childrens' />
                <Table
                    style={{ width: '70%', cursor: cursor }}
                    columns={columns}
                    dataSource={students ?? []}
                    rowKey='id'
                    onRow={(record, rowIndex) => {
                        return {
                            onClick: event => toDetails(record),
                            onMouseEnter: event => changeCursor 
                        };
                    }}
                    pagination={false}
                />
            </div>
            : null)
    );
}

const mapStateToProps = state => {
    return {
        user: state.userReducer.user,
        students: state.studentsReducer.students,
    }
}

const mapDispatchToProps = dispatch => {
    return {
        getStudents: () => {
            dispatch(
                studentsAction.getStudents()
            )
        },
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(HomeParent);