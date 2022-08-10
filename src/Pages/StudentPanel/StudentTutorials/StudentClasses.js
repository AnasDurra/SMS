import React from "react";
import { Table, Image, Row, Col, Button, Space, Input, PageHeader } from "antd";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { SearchOutlined } from "@ant-design/icons";
import * as studentActions from '../../../redux/Students/actions';
import * as classActions from '../../../redux/classes/actions';
import { connect } from "react-redux";

function StudentClasses(props) {
    const navigate = useNavigate();
    const classes = props.classes;
    const students = props.students;
    const user = props.user;

    useEffect(() => {
        props.getStudents();
        props.getClasses();
    }, []);

    const toSubjects = (record) => {
        navigate('/student/classes/' + record.id, { state: record });
    }

    let columns = [
        {
            title: 'Class Name',
            dataIndex: 'name',
            key: 'className',
            filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }) => {
                return (
                <div style={{ padding: 8 }}>
                    <Input
                    style={{ marginBottom: 8, display: 'block' }}
                    placeholder="Search..."
                    value={selectedKeys[0]}
                    onChange={(e) => {
                        setSelectedKeys(e.target.value ? [e.target.value] : []);
                        confirm({ closed: false });
                    }}
                    onPressEnter={() => {
                        confirm();
                    }}
                    onBlur={() => {
                        confirm();
                    }}
                    />
                    <Space>
                    <Button
                        size="small"
                        style={{ width: 90 }}
                        type="primary"
                        onClick={() => confirm()}
                        icon={<SearchOutlined />}
                    >
                        Search
                    </Button>
                    <Button
                        size="small"
                        style={{ width: '90px' }}
                        onClick={() => clearFilters({ confirm: true, closed: false })}
                    >
                        Reset
                    </Button>
                    </Space>
                </div>
                )
            },
            filterIcon: () => {
                return <SearchOutlined />
            },
            onFilter: (value, record) => {
                return record.name.toLowerCase().includes(value.toLowerCase());
            }
        },
    ];

    return (
        (classes !==0 ?
        <div>
            <Row style={{ paddingLeft: '20px'}} justify="space-around">
                <Col span={15}>
                    <PageHeader title="Classes :" />
                    <Table
                        rowKey="id"
                        columns={columns}
                        dataSource={classes ?? []}
                        onRow={(record, rowIndex) => {
                            return {
                                onClick: event => toSubjects(record)
                            };
                        }}
                        pagination={false}
                    />
                </Col>
                </Row>
                <Row justify="space-around">
                <Col>
                    <Image
                        preview={false}
                        width={400}
                        src="/Online learning-pana.png"
                    />
                </Col>
            </Row>
        </div>
        : null)
    );
}

const mapStateToProps = state => {
    return {
        students: state.studentsReducer.students,
        classes: state.classesReducer.classes,
        user: state.userReducer.user,
    }
}

const mapDispatchToProps = dispatch => {
    return {
        getStudents: () => {
            dispatch(
                studentActions.getStudents()
            )
        },
        getClasses: () => {
            dispatch(
            classActions.getClasses()
            )
        },
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(StudentClasses);

