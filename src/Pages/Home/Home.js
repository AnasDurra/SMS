import { React, useState } from 'react';
import { Layout, Row, Col, Typography, Button, Divider, Anchor, Image } from 'antd';
import { CarOutlined, BookOutlined, CalendarOutlined, DislikeOutlined, SnippetsOutlined, FileExclamationOutlined, FileDoneOutlined, YoutubeOutlined, HomeOutlined, LinkedinOutlined, FacebookOutlined, MailOutlined, PhoneOutlined } from '@ant-design/icons';
import { useNavigate } from "react-router-dom";
import TextArea from 'antd/lib/input/TextArea';

const { Footer, Content, Header } = Layout;
const { Title, Text } = Typography;

function Home() {
    const navigate = useNavigate();
    const { Link } = Anchor;

    return ( 
        <Layout>
            <Content>
                <Row>
                    <div className="parent">
                        <img className="image1" src="/Education-pana.png" alt="school kids"/>
                        <img className="image2" src="/circle2.png" alt="school kids"/>
                        <div className="centered">
                            <Typography>
                                <Title style={{color: "#7595a8"}}>Beautiful Website For <br /> Your School</Title>
                                <Text>
                                    To keep connected with us please login <br /> with your personal info
                                </Text>
                            </Typography>
                            <div style={{height : '50px'}}/>
                            <Button 
                            style={{width: 150, borderRadius: "14px"}}
                            onClick={() => navigate('/login')}
                            type="primary" 
                            >Log in</Button>
                        </div>
                    </div>
                </Row>
                <Row>
                    <div className='welcome'>
                        <Title style={{color: "#7595a8", padding: "20px"}}>Welcome!</Title>
                        <Text>
                        “We welcome you online students and their parents to our
                        beautiful school and we look forward to better results from our
                        students and we welcome the parents to have an insight into our achievements
                        and excellences in the different fields.”
                        </Text>
                    </div>
                </Row>
                <Row>
                    <div className='services'>
                        <Title style={{color: "#7595a8" , padding: "30px"}}>Our services</Title>
                        <Row gutter={[32, 48]}>
                            <Col span={6}>
                                <Title level={4}>
                                    <BookOutlined /><br />
                                    Library
                                </Title>
                                <Text>
                                Admin can upload different categories of books then teacher and student can download it.
                                </Text>
                            </Col>
                            <Col span={6}>
                                <Title level={4}>
                                    <CarOutlined /><br />
                                    Transportation
                                </Title>
                                <Text>
                                This system has a location for each student and admin can distribute the students to bus supervisors by region.
                                </Text>
                            </Col>
                            <Col span={6}>
                                <Title level={4}>
                                    <DislikeOutlined /><br />
                                    Complains
                                </Title>
                                <Text>
                                Send many important complains like complains of a teacher or schedule.
                                </Text>
                            </Col>
                            <Col span={6}>
                                <Title level={4}>
                                    <FileExclamationOutlined /><br />
                                    Marks Objection
                                </Title>
                                <Text>
                                Students can make an objection for their marks.
                                </Text>
                            </Col>

                            <Col span={6}>
                                <Title level={4}>
                                    <FileDoneOutlined /><br />
                                    Teacher Assignments
                                </Title>
                                <Text>
                                Teachers can send assignments to students like a homework or quiz.
                                </Text>
                            </Col>
                            <Col span={6}>
                                <Title level={4}>
                                    <YoutubeOutlined /><br />
                                    Tutorials
                                </Title>
                                <Text>
                                Teachers can upload videos explaining some ideas for their subjects.
                                </Text>
                            </Col>
                            <Col span={6}>
                                <Title level={4}>
                                    <SnippetsOutlined /><br />
                                    Certificates
                                </Title>
                                <Text>
                                Admin can make a certificates for each class.
                                </Text>
                            </Col>
                            <Col span={6}>
                                <Title level={4}>
                                    <CalendarOutlined /><br />
                                    Events
                                </Title>
                                <Text>
                                Admin can put special events for school with dates.
                                </Text>
                            </Col>
                        </Row>
                    </div>
                </Row>
            </Content>
            <div className='footer'>
                <div className='contact-us'>
                <Row gutter={[16, 16]}>
                    <Col span={8}>
                    <Title level={4}> 
                        <Image
                                preview={false}
                                width={80}
                                src="/brighttt.png"
                        />
                        Bright System
                    </Title>
                    <Text>
                        Contact us with phone number or email.
                    </Text>
                    </Col>
                    <Col span={8}>
                        <Title level={4}>Contact Us</Title>
                        <Button type="text">
                            <PhoneOutlined />
                            +963 957424 567
                        </Button><br />
                        <Button type="text">
                            <MailOutlined />
                            birght@gmail.com
                        </Button><br />
                        <Button type="text">
                            <FacebookOutlined />
                            Bright System
                        </Button><br />
                        <Button type="text">
                            <LinkedinOutlined />
                            BrightSystem
                        </Button>
                    </Col>
                    <Col span={8}>
                        <Title level={4}>Our Team</Title>
                        <Button type="text">Juman Dukmak</Button><br />
                        <Button type="text">Mhd Hadi Barakat</Button><br />
                        <Button type="text">Anas Rish</Button><br />
                        <Button type="text">Anas Durra</Button>
                    </Col>
                </Row>
                </div>
                
                <Footer style={{textAlign: 'center', background: 'rgba(117,149,168,0.01)'}}>
                <Divider />
                    Created by Bright team 2022 © All rights reserved
                </Footer>
            </div>
        </Layout>
    );
}

export default Home;


