import { DeleteOutlined, DownloadOutlined, EditOutlined, SearchOutlined } from "@ant-design/icons";
import { Button, Input, PageHeader, Table, Tag, Space } from "antd";
import React, { useEffect } from "react";
import { connect } from "react-redux";
import { useNavigate } from "react-router-dom";
import Spinner from "../../Components/Spinner";
import * as booksActions from './../../redux/books/actions';

const colors = ['geekblue', 'green', 'red', 'cyan', 'orange'];

function Books(props) {

    const navigate = useNavigate();

    useEffect(() => {
        props.getBooks();
    }, [])

    const books = props.books;

    const handleDownload = (record) => {
        props.downloadBook({
            fileName: record.file
        })
    }

    const handleEdit = (record) => {
        navigate('/book/edit/' + record.id, { state: record });
    }

    const handleDelete = (record) => {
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
                        onClick={() => handleDownload(record)} />
                    <EditOutlined
                        style={{ paddingLeft: '10px' }}
                        onClick={() => handleEdit(record)} />
                    <DeleteOutlined
                        style={{ paddingLeft: '10px' }}
                        onClick={() => handleDelete(record)} />
                </div>
            )
        },
    ];

    return (
        // (!props.loading ? 
        (!props.loading ?
            <div>
                <PageHeader title='Books' />
                <Table
                    columns={columns}
                    dataSource={books ?? []}
                    rowKey="id"
                />
                <div style={{ height: '100px' }}></div>
                <Button
                    style={{ position: 'absolute', right: '60px' }}
                    type="primary"
                    onClick={() => navigate('/book/add')}
                >
                    Add Book
                </Button>
                <div style={{ height: '100px' }}></div>
            </div>
            : <Spinner />)
            // : <Skeleton)
    );
}

const mapStateToProps = state => {
    return {
        books: state.booksReducer.books,
        loading: state.booksReducer.loading,
    }
}

const mapDispatchToProps = dispatch => {
    return {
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

export default connect(mapStateToProps, mapDispatchToProps)(Books);