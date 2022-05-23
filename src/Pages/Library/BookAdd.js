import { Button, Col, Divider, Form, Input, message, notification, PageHeader, Row, Select, Upload } from "antd";
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { connect } from "react-redux";
import * as categoreisActions from '../../redux/category/actions';
import * as booksActions from '../../redux/books/actions';
import { UploadOutlined } from "@ant-design/icons";

function BookAdd(props) {

    const [form] = Form.useForm();
    const { Option } = Select;
    const navigate = useNavigate();

    useEffect(() => {
        props.getCategories();
    }, [])

    const categories = props.categories;

    let filee = null;

    const onCreate = (values) => {
        const formData = new FormData();
        formData.append('file', filee);
        formData.append('name', values.name);
        // formData.append('categories_id[]', values.categories_id);
        values.categories_id.map(c =>
            formData.append('categories_id[]', c)
        );

        if (!filee) {
            notification.error({
                message: 'Unable To Add a Book',
                description: 'you need to select a book to upload' ,
                placement: 'bottomRight'
            })
        }
        else {
            props.addBook(formData);
            setTimeout(() => {
                navigate('/books');
                window.location.reload(true);
            }, 100);
        }

    }
    return (
        (categories ?
            <div>
                <Row>
                    <PageHeader onBack={() => navigate(-1)} title="Add Book" />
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
                                name="categories_id"
                                label="Category : "
                                rules={[
                                    {
                                        required: true,
                                        message: 'The category is required',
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

                            <Row>
                                <Col span={6}>
                                    <Upload
                                        accept=".pdf"
                                        beforeUpload={(file) => {
                                            filee = file;
                                            console.log({ file });
                                        }}
                                        listType="picture"
                                        // showUploadList={{pr}}
                                        progress={true}
                                    >
                                        <Button icon={<UploadOutlined />}>Click to Upload</Button>
                                    </Upload>
                                </Col>
                            </Row>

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
                                            onCreate(values);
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
        addBook: (payload) => {
            dispatch(
                booksActions.addBook(payload)
            )
        }
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(BookAdd);