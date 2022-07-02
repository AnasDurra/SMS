import { React, useState } from 'react';
import { Layout, Row, Col, Typography, Button, Divider, Anchor } from 'antd';
import { CarOutlined, BookOutlined, CalendarOutlined, DislikeOutlined, ScheduleOutlined, FileExclamationOutlined, FileDoneOutlined, YoutubeOutlined, HomeOutlined, LinkedinOutlined, FacebookOutlined, MailOutlined, PhoneOutlined } from '@ant-design/icons';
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
                                    <CarOutlined /><br />
                                    Transportation
                                </Title>
                                <Text>
                                This system has a location for each student and parents can edit their location???.
                                </Text>
                            </Col>
                            <Col span={6}>
                                <Title level={4}>
                                    <BookOutlined /><br />
                                    Library
                                </Title>
                                <Text>
                                ???.
                                </Text>
                            </Col>
                            <Col span={6}>
                                <Title level={4}>
                                    <CalendarOutlined /><br />
                                    Events
                                </Title>
                                <Text>
                                We welcome you online students and their parents to our beautiful school.
                                </Text>
                            </Col>
                            <Col span={6}>
                                <Title level={4}>
                                    <DislikeOutlined /><br />
                                    Complains
                                </Title>
                                <Text>
                                Export many important complains like complains of a teacher or schedule.
                                </Text>
                            </Col>

                            <Col span={6}>
                                <Title level={4}>
                                    <ScheduleOutlined /><br />
                                    Schedule
                                </Title>
                                <Text>
                                Each class has a weekly schedule details can be updated by managers.
                                </Text>
                            </Col>
                            <Col span={6}>
                                <Title level={4}>
                                    <FileExclamationOutlined /><br />
                                    Marks Obligation
                                </Title>
                                <Text>
                                Students can send an obligation of a mark and the teacher can edit mark or reject it.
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
                                Teachers can upload a videos like a course about their subjects.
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
                    <Title level={4}> <HomeOutlined /> SMS</Title>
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
                            SMS@yahoo.com
                        </Button><br />
                        <Button type="text">
                            <FacebookOutlined />
                            School
                        </Button><br />
                        <Button type="text">
                            <LinkedinOutlined />
                            SMS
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
                    Created by SMS team 2022 © All rights reserved
                </Footer>
            </div>
        </Layout>
    );
}

export default Home;

