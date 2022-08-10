import { Button, Input, Table, Typography, Space, PageHeader, Row, Col, Image } from "antd";
import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { useNavigate } from "react-router-dom";
import PageLabel from "../../../Components/PageLabel";
import * as categoreisActions from '../../../redux/category/actions';
import { SearchOutlined } from "@ant-design/icons";


const columns = [
    {
        title: 'Category',
        key: 'categoryName',
        dataIndex: 'name',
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
            return record.name.toLowerCase().includes(value.toLowerCase());
        }
    },
    {
        title: 'Books Num',
        key: 'categoryBooks',
        dataIndex: 'books',
        width: '10%',
        render: (books) => {
            return (
                <Typography
                    style={{ marginLeft: '25px' }}
                >
                    {books ? books.length : 0}
                </Typography>
            );
        }
    },
];

const TeacherCategories = (props) => {

    const navigate = useNavigate();
    const [isModalVisible, setIsModalVisible] = useState(false);

    useEffect(() => {
        props.getCategories();
    }, []);

    const categories = props.categories;

    const onCreate = (values) => {
        props.addCategory(values);
        setIsModalVisible(false);
    }

    const toDetails = (record) => {
        navigate('/teacher/categories/' + record.id, { state: record });
    }

    return ( 
        (categories ?
            <div>
                <Row justify="space-around" align="middle">
                    <Col span={12}>
                        <PageHeader title="Categories" />
                        <Table
                            width="20px"
                            rowKey="id"
                            columns={columns}
                            dataSource={categories ?? []}
                            onRow={(record, rowIndex) => {
                                return {
                                    onClick: event => toDetails(record)
                                };
                            }}
                        />
                    </Col>
                    <Col span={9} push={1}>
                        <Image
                            preview={false}
                            width={500}
                            src="/Book lover-bro.png"
                        />                
                    </Col>
                    <div style={{ height: '100px' }}></div>
                </Row>
            </div>
            : null)
    );
}

const mapStateToProps = state => {
    return {
        categories: state.categoriesReducer.categories,
    }
}

const mapDispatchToProps = dispatch => {
    return {
        getCategories: () => {
            dispatch(
                categoreisActions.getCategories()
            )
        },
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(TeacherCategories);