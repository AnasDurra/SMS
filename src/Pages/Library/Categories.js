import { Button, Table, Tag, Typography } from "antd";
import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { useNavigate } from "react-router-dom";
import PageLabel from "../../Components/PageLabel";
import NewCategoryModal from "./NewCategoryModal";
import * as categoreisActions from './../../redux/category/actions';

const columns = [
    {
        title: 'Category',
        key: 'categoryName',
        dataIndex: 'name',
    },
    {
        title: 'Books Num',
        key: 'categoryBooks',
        dataIndex: 'books',
        width: '10%',
        render: (books) => {
            return (
                <Typography
                    style={{marginLeft: '25px'}}
                >
                    {books.length}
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
        <div>
            <PageLabel name="Categoreis" />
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