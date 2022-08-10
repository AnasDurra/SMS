import React from "react";
import { Table, Image, Row, Col, Button, Space, Input, PageHeader } from "antd";
import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { SearchOutlined } from "@ant-design/icons";
import * as classActions from '../../../redux/classes/actions';
import { connect } from "react-redux";

function StudentSubjects(props) {
    const navigate = useNavigate();
    const location = useLocation();
    const classes = props.classes;

    useEffect(() => {
        props.getClasses();
    }, []);

    let currentClass = null;
    if (props.classes.length) {
        currentClass = props.classes.find(c => c.id === location.state.id);
    }

    const toTutorials = (record) => {
        navigate('/student/toturials/' + record.id, {state: record});
    }

    let columns = [
        {
            title: 'Subject Name',
            dataIndex: 'name',
            key: 'subjectName',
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
        (currentClass ?
        <div>
            <Row style={{ paddingLeft: '20px'}} justify="space-around">
                <Col span={15}>
                    <PageHeader 
                    onBack={() => navigate(-1)}
                    title="Subjects :" />
                    <Table
                        rowKey="id"
                        columns={columns}
                        dataSource={currentClass.subjects ?? []}
                        pagination={false}
                        onRow={(record) => {
                            return {
                                onClick: event => toTutorials(record)
                            }
                        }}
                    />
                </Col>
            </Row>
        </div>
        : null)
    );
}

const mapStateToProps = state => {
    return {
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
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(StudentSubjects);

