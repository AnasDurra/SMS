import { Button, Checkbox, DatePicker, Divider, PageHeader, Table } from "antd";
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import moment from 'moment';
import { connect } from "react-redux";
import * as absentsActions from '../../redux/absents/actions';

const studentsColumn = [
    {
        title: 'Name',
        dataIndex: ['name'],
        key: 'studentName',
        // sorter: (a, b) => a.subject_name.length - b.subject_name.length,
        // sortDirections: ['ascend', 'descend', 'ascend']
    },
    {
        title: 'Phone Number',
        dataIndex: ['phone_num'],
        key: 'studentPhone',
        // sorter: (a, b) => a.subject_name.length - b.subject_name.length,
        // sortDirections: ['ascend', 'descend', 'ascend']
    },
]

function ClassroomAbsents(props) {
    const location = useLocation();
    const navigate = useNavigate();
    const [selected, setSelected] = useState([]);
    const [selectedDate, setSelectedDate] = useState(moment().format("YYYY-MM-DD"));
    let datee = moment().format("YYYY-MM-DD");

    console.log(selected);

    const currentClassroom = location.state;


    const rowSelection = {
        onChange: (selectedRowKeys, selectedRows) => {
            setSelected([]);
            setSelected(selectedRowKeys.map(s => {
                return ({
                    student_id: s,
                    date: selectedDate,
                    is_justified: false
                });
            }));
            console.log(`selectedRowKeys: ${selectedRowKeys}`, 'selectedRows: ', selectedRows);
        },
        getCheckboxProps: (record) => ({
            // disabled: record.name === 'Hadi Barakat',
            name: record.name,
        }),
    };

    const handleSubmit = () => {
        const values = {};
        values.students_id = selected;
        props.addAbsents(values);
        navigate('/absents');
        console.log(values);
    }

    const onChange = (date, dateString) => {
        setSelectedDate(date.format("YYYY-MM-DD"));
        datee = date.format("YYYY-MM-DD")
        // console.log(date.format("YYYY-MM-DD"));
        // console.log(selectedDate);
        // console.log(datee);
    }

    return (
        <div>
            <PageHeader onBack={() => navigate(-1)} title="Select Absents Students :" />
            <DatePicker
                style={{ marginLeft: '40px' }}
                size="large"
                defaultValue={moment}
                // onChange={onChange}
                onSelect={onChange}
            // onOpenChange={onChange}
            />
            <Divider />
            {/* <PageHeader title="Select Absents Students :" /> */}
            <Table
                rowKey="id"
                rowSelection={{
                    type: Checkbox,
                    ...rowSelection,
                }}
                columns={studentsColumn}
                dataSource={currentClassroom.students ?? []}
            />
            <div style={{ height: '100px' }}></div>
            <Button
                type="primary"
                style={{
                    position: 'absolute',
                    right: '170px',
                    width: '110px'
                }}
                onClick={handleSubmit}
            >Submit</Button>
            <div style={{ height: '100px' }}></div>
        </div>
    );
}

const mapStateToProps = state => {
    return {
        //   classrooms: state.classroomsReducer.classrooms,
    }
}

const mapDispatchToProps = dispatch => {
    return {
        addAbsents: (payload) => {
            dispatch(
                absentsActions.addAbsents(payload)
            )
        },
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(ClassroomAbsents);