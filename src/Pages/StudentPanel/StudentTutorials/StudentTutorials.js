import React from "react";
import { Table, Typography, Row, Col, Button, Space, Input, PageHeader } from "antd";
import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { SearchOutlined } from "@ant-design/icons";
import * as classActions from '../../../redux/classes/actions';
import * as tutorialsActions from '../../../redux/tutorials/actions';
import { connect } from "react-redux";

function StudentTutorials(props) {
    const navigate = useNavigate();
    const location = useLocation();
    const classes = props.classes;
    const tutorials = props.tutorials;

    useEffect(() => {
        props.getClasses();
    }, []);

    let currentClass = null;
    useEffect(() => {
        if (props.classes.length) {
            currentClass = props.classes.find(c => c.id === location.state.class_id);
            props.getSubjectTutorials({
                class_id: currentClass.id,
                subject_id: location.state.id
            });
        }
    }, [props.classes]);

    const toDetails = (record) => {
        navigate('/toturials/' + record.id, {state: record});
    }

    let columns = [
        {
            title: 'Tutorial title',
            dataIndex: 'name',
            key: 'tutorialTitle',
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
        //(currentClass ?
            <div>
                <Row style={{ paddingLeft: '20px'}} justify="space-around">
                    <Col span={15}>
                        <PageHeader 
                        onBack={() => navigate(-1)}
                        title="Toturials :" />
                        <Table
                            rowKey="id"
                            columns={columns}
                            dataSource={tutorials ?? []}
                            pagination={false}
                            onRow={(record) => {
                                return {
                                    onClick: event => toDetails(record)
                                }
                            }}
                        />
                    </Col>
                </Row>
            </div>
           // : null)
        );
}

const mapStateToProps = state => {
    return {
        classes: state.classesReducer.classes,
        tutorials: state.tutorialsReducer.tutorials,
    }
}

const mapDispatchToProps = dispatch => {
    return {
        getClasses: () => {
            dispatch(
            classActions.getClasses()
            )
        },
        getSubjectTutorials: (payload) => {
            dispatch(
                tutorialsActions.getSubjectTutorials(payload)
            )
        },
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(StudentTutorials);

