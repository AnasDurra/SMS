import { Button, Input, PageHeader, Table, Tag, Space, Row, Col, Image } from 'antd';
import React, { useState } from 'react';
import { connect } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import * as categoreisActions from '../../../redux/category/actions';
import { DownloadOutlined, SearchOutlined } from '@ant-design/icons';
import * as booksActions from '../../../redux/books/actions';


const colors = ['geekblue', 'green', 'red', 'cyan', 'orange'];


function CategoryDetails(props) {
    const location = useLocation();
    const navigate = useNavigate();
    const [isModalVisible, setIsModalVisible] = useState(false);


    const category = props.categories.find(c => c.id === location.state.id);


    const handleDelete = (id) => {
        props.deleteCategory({
            id: id
        });
        navigate('/categories');
    }

    const onEdit = (values) => {
        values.id = category.id;
        props.updateCategory(values);
        setIsModalVisible(false);
    }

    const handleDownloadBook = (record) => {
        props.downloadBook({
            fileName: record.file
        })
    }

    const columns = [
        {
            title: 'Name',
            dataIndex: 'name',
            key: 'bookName',
            filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }) => {
                return (
                    <div style={{ padding: 8 }}>
                        <Input
                            style={{ marginBottom: 8, display: 'block' }}
                            placeholder="Search For Book"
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
            title: 'Category',
            key: 'category',
            dataIndex: 'categories',
            width: '50%',
            render: (_, { categories }) => (
                <>
                    {categories.map(c => {
                        // let color = c.name.length > 5 ? 'geekblue' : 'green';
                        let color = colors[Math.floor(Math.random() * colors.length)];
                        if (c === 'loser') {
                            color = 'volcano';
                        }
                        return (
                            <Tag color={color} key={c.id}>
                                {c.name.toUpperCase()}
                            </Tag>
                        );
                    })}
                </>
            ),
        },
        {
            title: 'Actions',
            key: 'downloadBook',
            width: '15%',
            render: (record) => (
                <div>
                    <DownloadOutlined
                        style={{ paddingLeft: '10px' }}
                        onClick={() => handleDownloadBook(record)} />
                </div>
            )
        },
    ];

    return (
        (category ?
            <div>
                <Row justify="space-around" align="middle">
                    <Col span={13}>
                        <PageHeader title={category.name} onBack={() => navigate(-1)} />
                        <Table
                            rowKey="id"
                            columns={columns}
                            dataSource={category.books ?? []}
                        />
                    </Col>
                    <Col span={8}>
                        <Image
                            preview={false}
                            width={500}
                            src="/Book lover-bro.png"
                        />                
                    </Col>
                <div style={{ height: '50px' }}></div>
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
        getBooks: () => {
            dispatch(
                booksActions.getBooks()
            )
        },
        downloadBook: (payload) => {
            dispatch(
                booksActions.downloadBook(payload)
            )
        },
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(CategoryDetails);