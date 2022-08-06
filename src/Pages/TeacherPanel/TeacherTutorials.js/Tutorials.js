import { DeleteOutlined, DownloadOutlined, EditOutlined, SearchOutlined } from "@ant-design/icons";
import { Button, Input, PageHeader, Table, Tag, Space, Col, Row, Image } from "antd";
import React, { useEffect } from "react";
import { connect } from "react-redux";
import { useNavigate } from "react-router-dom";
import * as tutorialsActions from '../../../redux/tutorials/actions';
import * as classesActions from '../../../redux/classes/actions';
import * as actions from '../../../redux/teachers/actions';

const Tutorials = (props) => {
    const colors = ['geekblue', 'green', 'red', 'cyan', 'orange'];
    const navigate = useNavigate();
    
    const tutorials = props.tutorials;
    const classes = props.classes;
    const user = props.user;

    useEffect(() => {
        props.getClasses();
        props.getTeacherTutorials({
            teacher_id: user.data.id
        })
    }, [])

    const handleEdit = (record) => {
        navigate('/tutorial/edit/' + record.id, { state: record });
    }

    const handleDelete = (record) => {
        props.deleteTutorial({
            id: record.id
        })
    }

    const toDetails = (record) => {
        navigate('/teacher/toturials/' + record.id, {state: record});
    }

    const columns = [
        {
            title: 'Name',
            dataIndex: 'name',
            key: 'tutorialName',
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
        // {
        //     title: 'Actions',
        //     key: 'editTutorial',
        //     width: '15%',
        //     render: (record) => (
        //         <div>
        //             <EditOutlined
        //                 style={{ paddingLeft: '10px' }}
        //                 onClick={() => handleEdit(record)} 
        //             />
        //             <DeleteOutlined
        //                 style={{ paddingLeft: '10px' }}
        //                 onClick={() => handleDelete(record)} 
        //             />
        //         </div>
        //     )
        // },
    ];
    return ( 
        <div>
            <Row style={{ paddingLeft: '20px'}}>
                <Col span={15}>
                    <PageHeader title='Tutorials :' />
                    <Table
                    columns={columns}
                    dataSource={tutorials ?? []}
                    rowKey="id"
                    onRow={(record) => {
                        return {
                            onClick: event => toDetails(record)
                        }
                    }}
                    />
                    <div style={{ height: '100px' }}></div>
                    <Button
                        style={{ position: 'absolute', right: '60px' }}
                        type="primary"
                        onClick={() => navigate('/tutorial/add')}
                    >
                        Add Tutorial
                    </Button>
                    <div style={{ height: '100px' }}></div>
                </Col>

                <Col span={9} push={1}>
                    <Image
                        preview={false}
                        width={500}
                        src="/Webinar-pana.png"
                    />                
                </Col>
            </Row>
        </div>
    );
}

const mapStateToProps = state => {
    return {
        tutorials: state.tutorialsReducer.tutorials,
        classes: state.classesReducer.classes,
        user: state.userReducer.user,
    }
}

const mapDispatchToProps = dispatch => {
    return {
        getTeacherTutorials: (payload) => {
            dispatch(
                tutorialsActions.getTeacherTutorials(payload)
            )
        },
        getClasses: () => {
            dispatch(
                classesActions.getClasses()
            )
        },
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(Tutorials);
