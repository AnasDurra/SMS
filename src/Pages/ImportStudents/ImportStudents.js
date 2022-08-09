import { Button, Checkbox, Col, Input, notification, PageHeader, Result, Row, Select, Space, Table, Typography } from "antd";
import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { useNavigate } from "react-router-dom";
import Spinner from "../../Components/Spinner";
import * as archiveActions from '../../redux/archive/actions';
import * as importActions from '../../redux/import/actions';
import * as classActions from '../../redux/classes/actions';
import { SearchOutlined } from "@ant-design/icons";

function ImportStudents(props) {

    let studentsColumn = [
        {
            title: 'Name',
            dataIndex: ['user', 'name'],
            key: 'studentName',
            filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }) => {
                return (
                    <div style={{ padding: 8 }}>
                        <Input
                            style={{ marginBottom: 8, display: 'block' }}
                            placeholder="Search For Student"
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
                return record.user.name.toLowerCase().includes(value.toLowerCase());
            }
        },
    ];

    const [toClass, setToClass] = useState(null);
    const [selected, setSelected] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        props.getLastYearClasses();
        props.getClasses();
    }, []);

    const { Option } = Select;

    const handleFrom = (v) => {
        props.getStudents({
            class_id: v
        })
    }

    const handleTo = (v) => {
        setToClass(v);
    }

    const rowSelection = {
        onChange: (selectedRowKeys, selectedRows) => {
            setSelected([]);
            setSelected(selectedRowKeys);
            console.log(`selectedRowKeys: ${selectedRowKeys}`, 'selectedRows: ', selectedRows);
        },
        getCheckboxProps: (record) => ({
            name: record.name,
        }),
    };

    const handleSubmit = () => {
        if (toClass && selected.length != 0) {
            props.importStudents({
                class_id: toClass,
                student_ids: selected,
            });
            setTimeout(() => {
                navigate('/students');
            }, 50)
        }
        else if (toClass == null && selected.length > 0) {
            notification.error({
                placement: 'bottomRight',
                message: 'Please Fill All The Info.',
                description: 'select the class you want to import to.',
            })
        }

        else if (toClass != null && selected.length == 0) {
            notification.error({
                placement: 'bottomRight',
                message: 'Please Fill All The Info.',
                description: 'select at least one student.',
            })
        }
        else {
            notification.error({
                placement: 'bottomRight',
                message: 'Please Fill All The Info.',
                // description: 'select the class you want to import to',
            })
        }

    }

    return (
        (!props.noData ?
            (props.lastYearClasses.length != 0 ?
                <div>
                    <PageHeader title="Import Students:" />
                    <div style={{ height: '20px' }}></div>
                    <Row>
                        <Col>
                            <Typography>
                                Import From:
                            </Typography>
                            <div style={{ height: '10px' }}></div>
                            <Select
                                style={{ width: '150px' }}
                                onSelect={(v) => handleFrom(v)}
                            >
                                {props.lastYearClasses.map((c) => {
                                    return <Option key={c.id}>{c.name}</Option>
                                })}
                            </Select>
                        </Col>

                        <Col offset={3}>
                            <Typography>
                                Import To:
                            </Typography>
                            <div style={{ height: '10px' }}></div>
                            <Select
                                style={{ width: '150px' }}
                                onSelect={(v) => handleTo(v)}
                            >
                                {props.classes.map((c) => {
                                    return <Option key={c.id}>{c.name}</Option>
                                })}
                            </Select>
                        </Col>
                    </Row>
                    <div style={{ height: '50px' }}></div>
                    <Table
                        rowKey="user_id"
                        rowSelection={{
                            type: Checkbox,
                            ...rowSelection,
                        }}
                        columns={studentsColumn}
                        dataSource={props.students ?? []}
                        style={{ width: '60%' }}
                        pagination={{
                            defaultPageSize: 10,
                        }}
                    />
                    <div style={{ height: '100px' }}></div>
                    <Button
                        style={{ position: 'absolute', right: '230px', width: '100px' }}
                        type="primary"
                        onClick={handleSubmit}
                    >
                        Submit
                    </Button>
                    <div style={{ height: '73px' }}></div>
                </div>
                : <Spinner />)
            : <div>
                <Result
                    title="There is no data to show"
                    extra={
                        <Button 
                            type="primary" 
                            key="console"
                            onClick={() => navigate('/dashboard')}
                        >
                            Go To Dashboard
                        </Button>
                    }
                />
                <div style={{height: '300px'}}></div>
            </div>)
    );
}

const mapStateToProps = state => {
    return {
        lastYearClasses: state.importReducer.lastYearClasses,
        students: state.importReducer.students,
        checkYear: state.archiveReducer.check,
        classes: state.classesReducer.classes,
        noData: state.importReducer.noData,
    }
}

const mapDispatchToProps = dispatch => {
    return {
        check: () => {
            dispatch(
                archiveActions.checkActiveYear()
            )
        },
        getLastYearClasses: () => {
            dispatch(
                importActions.getLastYearClasses()
            )
        },
        getStudents: (payload) => {
            dispatch(
                importActions.getClassStudents(payload)
            )
        },
        importStudents: (payload) => {
            dispatch(
                importActions.importStudents(payload)
            )
        },
        getClasses: () => {
            dispatch(
                classActions.getClasses()
            )
        },
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(ImportStudents);