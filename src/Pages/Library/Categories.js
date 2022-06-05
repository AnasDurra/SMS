import { Button, Input, Table, Typography, Space, PageHeader } from "antd";
import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { useNavigate } from "react-router-dom";
import PageLabel from "../../Components/PageLabel";
import NewCategoryModal from "./NewCategoryModal";
import * as categoreisActions from './../../redux/category/actions';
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


function Categoreis(props) {
    const navigate = useNavigate();
    const [isModalVisible, setIsModalVisible] = useState(false);

    useEffect(() => {
        props.getCategories();
    }, []);

    const categories = props.categories;

    console.log(categories);

    const onCreate = (values) => {
        console.log(values);
        props.addCategory(values);
        setIsModalVisible(false);
    }

    const toDetails = (record) => {
        navigate('/categories/' + record.id, { state: record });
    }


    return (
        (categories ?
            <div>
                {/* <PageLabel name="Categoreis" /> */}
                <PageHeader title="Categories" />
                <Table
                    rowKey="id"
                    columns={columns}
                    dataSource={categories ?? []}
                    onRow={(record, rowIndex) => {
                        return {
                            onClick: event => toDetails(record)
                        };
                    }}
                />
                <div style={{ height: '100px' }}></div>
                <Button
                    style={{ position: 'absolute', right: '60px' }}
                    type="primary"
                    onClick={() => setIsModalVisible(true)}
                >
                    Add Category
                </Button>
                <NewCategoryModal
                    visible={isModalVisible}
                    onCreate={onCreate}
                    onCancel={() => setIsModalVisible(false)}
                />
                <div style={{ height: '100px' }}></div>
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
        addCategory: (payload) => {
            dispatch(
                categoreisActions.addCategory(payload)
            )
        }
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(Categoreis);