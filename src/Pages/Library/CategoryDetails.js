import { Button, Input, PageHeader, Table, Tag, Space } from 'antd';
import React, { useState } from 'react';
import { connect } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import DeleteConfirm from '../../Components/DeleteConfirm';
import EditCategoryModal from './EditCategoryModal';
import * as categoreisActions from './../../redux/category/actions';
import { DeleteOutlined, DownloadOutlined, EditOutlined, SearchOutlined } from '@ant-design/icons';
import * as booksActions from './../../redux/books/actions';


const colors = ['geekblue', 'green', 'red', 'cyan', 'orange'];


function CategoryDetails(props) {
    const location = useLocation();
    const navigate = useNavigate();
    const [isModalVisible, setIsModalVisible] = useState(false);


    const category = props.categories.find(c => c.id === location.state.id);
    console.log(category);


    const handleDelete = (id) => {
        props.deleteCategory({
            id: id
        });
        navigate('/categories');
    }

    const onEdit = (values) => {
        values.id = category.id;
        console.log(values);
        props.updateCategory(values);
        setIsModalVisible(false);
    }

    const handleDownloadBook = (record) => {
        props.downloadBook({
            fileName: record.file
        })
        console.log(record);
    }

    const handleEditBook = (record) => {
        console.log(record);
        navigate('/book/edit/' + record.id, { state: record });
    }

    const handleDeleteBook = (record) => {
        console.log(record);
        props.deleteBook({
            id: record.id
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
                    <EditOutlined
                        style={{ paddingLeft: '10px' }}
                        onClick={() => handleEditBook(record)} />
                    <DeleteOutlined
                        style={{ paddingLeft: '10px' }}
                        onClick={() => handleDeleteBook(record)} />
                </div>
            )
        },
    ];

    return (
        (category ?
            <div>
                <PageHeader title={category.name} onBack={() => navigate(-1)} />
                <Table
                    rowKey="id"
                    columns={columns}
                    dataSource={category.books ?? []}
                />
                <div style={{ height: '30px' }}></div>
                <Button
                    style={{ position: 'absolute', right: '150px', width: '80px' }}
                    type="primary"
                    onClick={() => setIsModalVisible(true)}
                >
                    Edit
                </Button>
                <DeleteConfirm confirm={() => handleDelete(category.id)}>
                    <Button
                        style={{
                            position: 'absolute',
                            right: '60px',
                            background: '#ff4c4c',
                            borderColor: '#ff4c4c',
                        }}
                        type="primary"
                    >
                        Delete
                    </Button>
                </DeleteConfirm>
                <EditCategoryModal
                    visible={isModalVisible}
                    onEdit={onEdit}
                    onCancel={() => setIsModalVisible(false)}
                    value={category.name}
                />
                <div style={{ height: '50px' }}></div>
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
        updateCategory: (payload) => {
            dispatch(
                categoreisActions.editCategory(payload)
            )
        },
        deleteCategory: (payload) => {
            dispatch(
                categoreisActions.deleteCategory(payload)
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
        deleteBook: (payload) => {
            dispatch(
                booksActions.deleteBook(payload)
            )
        },
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(CategoryDetails);