import React, { useState } from 'react'
import axios from 'axios';
import $ from 'jquery';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { omit } from 'lodash'

const Registration = () => {
    const navigate = useNavigate();
    if (localStorage.getItem('login_data') != null) {
        navigate('/');
    }
    const [user, setUser] = useState({});
    const [errors, setErrors] = useState({});
    const setVal = (e) => {
        e.persist();
        setUser((prev) => ({ ...prev, [e.target.name]: e.target.value }));
        validate(e.target.name, e.target.value);
    }

    const validate = (name, value) => {
        switch (name) {
            case 'first_name':
                if (value == undefined || value == '') {
                    setErrors({
                        ...errors,
                        first_name: 'Field cannot be empty'
                    })
                } else if (value.length <= 4) {
                    setErrors({
                        ...errors,
                        first_name: 'First name atleast have 5 letters'
                    })
                } else {
                    let newObj = omit(errors, "first_name");
                    setErrors(newObj);
                }
                break;
            case 'last_name':
                if (value == undefined || value == '') {
                    setErrors({
                        ...errors,
                        last_name: 'Field cannot be empty'
                    })
                } else if (value.length <= 4) {
                    setErrors({
                        ...errors,
                        last_name: 'Last name atleast have 5 letters'
                    })
                } else {
                    let newObj = omit(errors, "last_name");
                    setErrors(newObj);
                }
                break;
            case 'email':
                if (
                    !new RegExp(/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/).test(value)
                ) {
                    setErrors({
                        ...errors,
                        email: 'Enter a valid email address'
                    })
                } else {
                    let newObj = omit(errors, "email");
                    setErrors(newObj);
                }
                break;

            case 'password':
                if (
                    !new RegExp(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9]).{8,}$/).test(value)
                ) {
                    setErrors({
                        ...errors,
                        password: 'Password should contains atleast 8 charaters and containing uppercase,lowercase and numbers'
                    })
                } else {

                    let newObj = omit(errors, "password");
                    setErrors(newObj);

                }
                break;
            case 'confirm_pass':
                if (value !== user.password) {
                    setErrors({
                        ...errors,
                        confirm_pass: "Password does not match"
                    })
                } else {
                    let newObj = omit(errors, "confirm_pass");
                    setErrors(newObj);
                }
                break;

            default:
                break;
        }
    }

    // function seprator(obj){
    //     let res = '';
    //     obj.map((item) => {
    //         if(res == ''){
    //             res = item.value;
    //         }
    //         else{
    //             res = res + ','+ item.value;
    //         }
    //     })
    //     return res
    // }

    const SendOtp = async (email) => {
        if (email != '') {
            await axios.post('https://beeta.shica.io:8448/forgot-pass', { email: email }).then(function (response) {
                if (response.data.status == '200') {
                    localStorage.setItem('forgot_email', JSON.stringify({ email: email }));
                    navigate('/otp-verify');
                } else {
                    $('.msg-box').removeClass('green')
                    $('.msg-box').addClass('red').text(response.data.message);
                }
            }).catch(function (error) { });
        }
    }

    const addUser = async (e) => {
        e.preventDefault();
        $('.msg-box').removeClass('green')
        $('.msg-box').removeClass('red')
        if (Object.keys(errors).length === 0) {
            if (user.first_name && user.last_name && user.email && user.password) {
                e.target.classList.add('loadin');
                await axios.post('https://beeta.shica.io:8448/addUser', { info: user }).then(function (response) {
                    if (response.data.status == '200') {
                        SendOtp(user.email);
                    } else {
                        e.target.classList.remove('loadin');
                        $('.msg-box').removeClass('green')
                        $('.msg-box').addClass('red').text(response.data.message);
                    }
                }).catch(function (error) {
                    console.log(error);
                });
            } else {
                e.target.classList.remove('loadin');
                $('.msg-box').removeClass('green')
                $('.msg-box').addClass('red').text("Some Field are Empty");
            }
        } else {
            e.target.classList.remove('loadin');
            $('.msg-box').removeClass('green')
            $('.msg-box').addClass('red').text("Some Field are Empty");
        }

        // $('input').each(function () {
        //     if ($(this).val() == '') {
        //         $(this).addClass('err')
        //     } else {
        //         $(this).removeClass('err')
        //     }
        // })

    }
    useEffect(() => {
        $('.show-pass').unbind().click(function () {
            if ($(this).hasClass('sho')) {
                $(this).prev().attr('type', 'password');
                $(this).removeClass('sho');
            } else {
                $(this).prev().attr('type', 'text');
                $(this).addClass('sho');
            }
        })
    })
    console.log(errors)
    return (
        <section className="aouther-form-page">
            <div className="container">
                <div className="row">
                    <div className="col-lg-8 col-md-12 centerCol">
                        <div className="auth-head">
                            <h2>Sign up with Email</h2>
                            <div className="aut-form-box">
                                <form action="#">
                                    <div className="row">
                                        <div className="col-lg-6 col-md-12">
                                            <div className="auth-form">
                                                <input type="text" name="first_name" onChange={setVal} id placeholder="First Name" />
                                                {errors.first_name ? <div className='errorr'>{errors.first_name}</div> : false}
                                            </div>
                                        </div>
                                        <div className="col-lg-6 col-md-12">
                                            <div className="auth-form">
                                                <input type="text" name="last_name" onChange={setVal} id placeholder="Last Name" />
                                                {errors.last_name ? <div className='errorr'>{errors.last_name}</div> : false}
                                            </div>
                                        </div>
                                        <div className="col-lg-12">
                                            <div className="auth-form">
                                                <input type="email" name="email" onChange={setVal} id placeholder="Email Address" />
                                                {errors.email ? <div className='errorr'>{errors.email}</div> : false}
                                            </div>
                                        </div>
                                        <div className="col-lg-6 col-md-6">
                                            <div className="auth-form position-relative">
                                                <input type="password" name="password" onChange={setVal} id placeholder="Enter Password" />
                                                <span className="show-pass"><i className="fa-sharp fa-regular fa-eye"></i><i className="fa-sharp fa-regular fa-eye-slash d-none"></i></span>
                                                {errors.password ? <div className='errorr'>{errors.password}</div> : false}
                                            </div>
                                        </div>
                                        <div className="col-lg-6 col-md-6">
                                            <div className="auth-form position-relative">
                                                <input type="password" name="confirm_pass" id="confirm-pass" onChange={setVal} placeholder="Confirm Password" />
                                                <span className="show-pass"><i className="fa-sharp fa-regular fa-eye"></i><i className="fa-sharp fa-regular fa-eye-slash d-none"></i></span>
                                                {errors.confirm_pass ? <div className='errorr'>{errors.confirm_pass}</div> : false}
                                            </div>
                                        </div>
                                        <div className="col-lg-12 col-md-12 mt-3">
                                            <div className="auth-social chek">
                                                <input type="checkbox" name="checkbox" id="chek" />
                                                <label htmlFor="chek">I agree to receiving marketing emails.</label>
                                            </div>
                                        </div>
                                        <div className="col-lg-12 col-md-12 text-center">
                                            <div className="auth-btn">
                                                <button onClick={addUser} disabled={Object.keys(errors).length !== 0 ? true : false}> Register Now</button>
                                            </div>
                                        </div>
                                        <div className='msg-box'></div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

    )
}

export default Registration