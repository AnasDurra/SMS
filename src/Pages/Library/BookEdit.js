import { Button, Col, Divider, Form, Input, message, PageHeader, Row, Select, Upload } from "antd";
import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { connect } from "react-redux";
import * as categoreisActions from '../../redux/category/actions';
import * as booksActions from '../../redux/books/actions';
import { UploadOutlined } from "@ant-design/icons";

function BookEdit(props) {

    const [form] = Form.useForm();
    const { Option } = Select;
    const navigate = useNavigate();
    const location = useLocation();

    const currentBook = location.state;
    console.log(currentBook);
    let bookCategories = [];
    currentBook.categories.map(c => 
        bookCategories = bookCategories.concat(c.id)
    );

    useEffect(() => {
        props.getCategories();
    }, [])

    const categories = props.categories;

    const onEdit = (values) => {
        const formData = new FormData();
        formData.append('name', values.name);
        values.categories_id.map(c => 
            formData.append('categories_id[]', c)
        );
        formData.append('id', currentBook.id);

        values.id = currentBook.id;
        props.editBook(values);
        // setTimeout(() => {
            navigate('/books');
            // window.location.reload(true);
        // } , 100 );
    }
    return (
        (categories ?
            <div>
                <Row>
                    <PageHeader onBack={() => navigate(-1)} title="Edit Book" />
                    <Col offset={5} span={19}>

                        <Form
                            form={form}
                            layout="vertical"
                            name="addBook"
                            requiredMark={false}
                            wrapperCol={{
                                span: 14
                            }}
                        >
                            {/* <Divider /> */}
                            <Form.Item
                                initialValue={currentBook.name}
                                name="name"
                                label="Name : "
                                rules={[
                                    {
                                        required: true,
                                        message: 'The name is required',
                                    },
                                    {
                                        pattern: /^[a-zA-Z0-9\s]+$/,
                                        message: 'Name can only include letters and numbers.',
                                    },
                                ]}
                            >
                                <Input />
                            </Form.Item>
                            <Form.Item
                                initialValue={bookCategories}
                                name="categories_id"
                                label="Category : "
                                rules={[
                                    {
                                        required: true,
                                        message: 'The name is required',
                                    },
                                ]}
                            >
                                <Select
                                    placeholder={'select category'}
                                    mode="multiple"
                                >
                                    {categories.map(c => {
                                        return (
                                            <Option key={c.id} value={c.id}>{c.name}</Option>
                                        );
                                    })}
                                </Select>
                            </Form.Item>

                            {/* <Upload
                                accept=".pdf"
                                beforeUpload={(file) => {
                                    filee = file;
                                    console.log({ file });
                                }}
                            >
                                <Button icon={<UploadOutlined />}>Click to Upload</Button>
                            </Upload> */}

                            <div style={{ height: '30px' }}></div>
                            <Button
                                type="primary"
                                style={{
                                    position: 'absolute',
                                    right: '170px',
                                    width: '110px'
                                }}
                                onClick={() => {
                                    form
                                        .validateFields()
                                        .then((values) => {
                                            // form.resetFields();
                                            onEdit(values);
                                        })
                                        .catch((info) => {
                                            console.log('Validate Failed:', info);
                                        });
                                }}
                            >
                                Submit
                            </Button>
                            <div style={{ height: '140px' }}></div>
                        </Form>
                    </Col>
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
        editBook: (payload) => {
            dispatch(
                booksActions.editBook(payload)
            )
        }
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(BookEdit);