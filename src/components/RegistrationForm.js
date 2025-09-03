import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';

const RegistrationForm = ({ onRegisterSuccess }) => {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    mobile: '',
    password: '',
    confirmPassword: '',
    state: '',
    district: '',
    referral_code: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [isPasswordFocused, setIsPasswordFocused] = useState(false);

  // UI state for input focus
  const [focusedInput, setFocusedInput] = useState('');

  // OTP related states
  const [otpDigits, setOtpDigits] = useState(['', '', '', '']);
  const [otpSent, setOtpSent] = useState(false);
  const [sendingOtp, setSendingOtp] = useState(false);
  const [verifyingOtp, setVerifyingOtp] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [otpError, setOtpError] = useState('');
  const [otpResendCooldown, setOtpResendCooldown] = useState(0);
  const otpCooldownSeconds = 30;
  const otpResendTimerRef = useRef(null);

  // Define common styles for the new look
  const baseGreen = '#257341';
  const lightGreen = '#4CAF50';
  const darkerGreen = '#1e5c2c';
  const disabledColor = '#9ccc9c';
  const lightGrayBorder = '#e0e0e0';
  const subtleTextColor = '#666';

  const inputContainerStyle = {
    marginBottom: '16px', // Adjusted for slightly more breathing room but still compact
  };

  const labelStyle = {
    display: 'block',
    marginBottom: '4px', // Slightly more space between label and input
    fontWeight: 500,
    color: subtleTextColor,
    textAlign: 'left',
    fontSize: '0.9em', // Slightly smaller label font
  };

  const fieldBaseStyle = {
    width: '100%',
    padding: '10px 10px', // Increased horizontal padding slightly
    border: `1px solid ${lightGrayBorder}`, // Lighter, more subtle border
    borderRadius: '8px', // Slightly more rounded
    fontSize: '1em',
    outline: 'none', // Remove default outline
    boxSizing: 'border-box',
    transition: 'border-color 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease',
    backgroundColor: '#f9f9f9', // Very light background for inputs
  };

  const fieldFocusStyle = {
    borderColor: baseGreen,
    boxShadow: `0 0 0 2px ${baseGreen}40`, // A subtle glow effect on focus
    backgroundColor: '#fff', // White background on focus
  };

  const selectFieldStyle = {
    ...fieldBaseStyle,
    appearance: 'none',
    backgroundImage: 'url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23666666%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-6.5%200-12.3%203.1-16.1%208.1-3.7%205.1-4.5%2011.6-2.6%2017.7l139.3%20220.6c3.4%205.4%209.6%208.7%2016.2%208.7h.1c6.6%200%2012.8-3.4%2016.2-8.7L287%2095.1c1.9-6.1%201.1-12.7-2.6-17.7z%22%2F%3E%3C%2Fsvg%3E")', // Darker arrow
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'right 12px center',
    backgroundSize: '0.8em', // Slightly smaller arrow
    paddingRight: '36px', // Adjust padding for arrow
  };

  const mobileInputWrapperStyle = {
    position: 'relative',
    width: '100%',
    minHeight: '48px', // Keep min-height to reduce jumps
    marginBottom: '8px', // Maintain tighter spacing here
  };

  const sendOtpButtonStyle = {
    position: 'absolute',
    right: '8px', // Adjusted for new padding
    top: '50%',
    transform: 'translateY(-50%)',
    padding: '6px 12px', // Slightly more padding
    backgroundColor: lightGreen,
    color: 'white',
    border: 'none', // No border
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '0.85em',
    fontWeight: '600',
    whiteSpace: 'nowrap',
    transition: 'background-color 0.2s ease, opacity 0.2s ease',
  };

  const spinnerStyle = {
    display: 'inline-block',
    width: '16px',
    height: '16px',
    border: '2px solid #fff',
    borderTop: '2px solid transparent',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
    marginLeft: '8px',
    verticalAlign: 'middle',
  };

  useEffect(() => {
    let timer;
    if (otpResendCooldown > 0) {
      timer = setTimeout(() => {
        setOtpResendCooldown(prev => prev - 1);
      }, 1000);
    }
    return () => {
      if (timer) {
        clearTimeout(timer);
      }
      if (otpResendTimerRef.current) {
        clearInterval(otpResendTimerRef.current);
      }
    };
  }, [otpResendCooldown]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "mobile") {
      if (otpSent || otpVerified) {
        setOtpSent(false);
        setOtpVerified(false);
        setOtpDigits(['', '', '', '']);
        setOtpError('');
        setOtpResendCooldown(0);
        if (otpResendTimerRef.current) {
          clearInterval(otpResendTimerRef.current);
        }
        setSuccess('');
      }
    }

    setForm({ ...form, [name]: value });
  };

  const isMobileValid = /^\d{10}$/.test(form.mobile);

  const sendOtp = async () => {
    setSendingOtp(true);
    setError('');
    setOtpError('');
    setSuccess('');
    setOtpDigits(['', '', '', '']);
    setOtpVerified(false);
    try {
      await new Promise((res) => setTimeout(res, 1500)); // Simulate API call
      setOtpSent(true);
      setSuccess(`OTP sent to +91-${form.mobile}`);

      setOtpResendCooldown(otpCooldownSeconds);
      if (otpResendTimerRef.current) {
        clearInterval(otpResendTimerRef.current);
      }
      otpResendTimerRef.current = setInterval(() => {
        setOtpResendCooldown(prev => {
          if (prev === 1) {
            clearInterval(otpResendTimerRef.current);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

    } catch (err) {
      setError(err.response?.data?.error || "Failed to send OTP. Please try again.");
    } finally {
      setSendingOtp(false);
    }
  };

  const verifyOtp = async () => {
    const combinedOtp = otpDigits.join('');
    if (combinedOtp.length !== 4) {
      setOtpError('Please enter all 4 digits.');
      return;
    }
    setVerifyingOtp(true);
    setOtpError('');
    setSuccess('');
    try {
      await new Promise(res => setTimeout(res, 1500)); // Simulate API call
      if (combinedOtp === '1234') { // Example OTP for verification
        setOtpVerified(true);
        setSuccess("Phone number verified successfully!"); 
        if (otpResendTimerRef.current) {
          clearInterval(otpResendTimerRef.current);
          setOtpResendCooldown(0);
        }
      } else {
        throw new Error('Invalid OTP');
      }
    } catch (err) {
      setOtpError(err.message || 'Invalid or expired OTP. Please try again.');
      setOtpVerified(false);
    } finally {
      setVerifyingOtp(false);
    }
  };


  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError('');
    setSuccess('');

    // --- Frontend Validation ---
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }

    const mobileRegex = /^[0-9]{10}$/;
    if (!mobileRegex.test(form.mobile)) {
      setError('Mobile number must be exactly 10 digits');
      setLoading(false);
      return;
    }

    if (!otpVerified) {
      setError("Please verify your mobile number with OTP before registering.");
      setLoading(false);
      return;
    }

    const passwordFullRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d|(?=.*\W)).{6,}$/;
    if (!passwordFullRegex.test(form.password)) {
      setError('Password must be at least 6 characters long, include at least one uppercase letter, one lowercase letter, and one number or special character.');
      setLoading(false);
      return;
    }
    // --- End Frontend Validation ---

    try {
      // Combine firstName and lastName into a single name field for backend, and include confirmPassword as backend expects it
      const { firstName, lastName, ...payload } = form;
      const finalPayload = {
        ...payload,
        name: `${firstName} ${lastName}`.trim(),
        mobileVerified: otpVerified,
        confirmPassword: form.confirmPassword
      };

      const response = await axios.post(
        'http://localhost:5000/api/auth/register',
        finalPayload
      );
      setSuccess(response.data.message);
      setError('');
      setForm({ firstName: '', lastName: '', mobile: '', password: '', confirmPassword: '', state: '', district: '', referral_code: '' });
      setOtpSent(false);
      setOtpVerified(false);
      setOtpDigits(['', '', '', '']);
      setOtpError('');
      setOtpResendCooldown(0);
      if (otpResendTimerRef.current) {
        clearInterval(otpResendTimerRef.current);
      }
      if (onRegisterSuccess) {
        onRegisterSuccess();
      }
    } catch (err) {
      console.error("Registration API error:", err);
      setError(err.response?.data?.error || "Registration failed. Please try again.");
      setSuccess('');
    } finally {
      setLoading(false);
    }
  };

  const passwordRules = [
    { test: /.{6,}/, label: "Minimum 6 characters" },
    { test: /[A-Z]/, label: "At least one uppercase letter" },
    { test: /[a-z]/, label: "At least one lowercase letter" },
    { test: /[\d\W]/, label: "At least one number or special character" }
  ];

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
      }}
    >
      {/* First Name & Last Name (Side by Side) */}
      <div style={{ ...inputContainerStyle, display: 'flex', gap: '16px' }}>
        <div style={{ flex: 1, position: 'relative' }}> {/* Added position: relative for potential future icons */}
          <label style={labelStyle}>First Name:</label>
          <input
            required
            type="text"
            name="firstName"
            value={form.firstName}
            onChange={handleChange}
            placeholder="Enter first name"
            style={{
              ...fieldBaseStyle,
              ...(focusedInput === 'firstName' ? fieldFocusStyle : {}),
            }}
            onFocus={() => setFocusedInput('firstName')}
            onBlur={() => setFocusedInput('')}
            disabled={otpVerified}
          />
        </div>
        <div style={{ flex: 1, position: 'relative' }}>
          <label style={labelStyle}>Last Name:</label>
          <input
            required
            type="text"
            name="lastName"
            value={form.lastName}
            onChange={handleChange}
            placeholder="Enter last name"
            style={{
              ...fieldBaseStyle,
              ...(focusedInput === 'lastName' ? fieldFocusStyle : {}),
            }}
            onFocus={() => setFocusedInput('lastName')}
            onBlur={() => setFocusedInput('')}
            disabled={otpVerified}
          />
        </div>
      </div>

      {/* Mobile Number & OTP Section */}
      <div style={inputContainerStyle}>
        <label style={labelStyle}>Mobile Number:</label>
        <div style={mobileInputWrapperStyle}>
          <input
            required
            type="text"
            name="mobile"
            value={form.mobile}
            onChange={handleChange}
            placeholder="Enter 10 digit mobile number"
            maxLength={10}
            style={{
              ...fieldBaseStyle,
              paddingRight: (isMobileValid && !otpSent && !otpVerified) ? '90px' : '12px',
              ...(focusedInput === 'mobile' ? fieldFocusStyle : {}),
              borderColor: otpVerified ? 'green' : (otpError ? 'red' : (focusedInput === 'mobile' ? baseGreen : lightGrayBorder)),
            }}
            onFocus={() => setFocusedInput('mobile')}
            onBlur={() => setFocusedInput('')}
            disabled={otpVerified && !sendingOtp && !verifyingOtp}
          />
          {isMobileValid && !otpSent && !otpVerified && (
            <button
              type="button"
              onClick={sendOtp}
              disabled={sendingOtp || otpResendCooldown > 0}
              style={{
                ...sendOtpButtonStyle,
                backgroundColor: sendingOtp || otpResendCooldown > 0 ? disabledColor : lightGreen,
              }}
              onMouseEnter={(e) => {
                if (!(sendingOtp || otpResendCooldown > 0)) {
                  e.currentTarget.style.backgroundColor = darkerGreen;
                }
              }}
              onMouseLeave={(e) => {
                if (!(sendingOtp || otpResendCooldown > 0)) {
                  e.currentTarget.style.backgroundColor = lightGreen;
                }
              }}
            >
              {sendingOtp ? (
                <>
                  Sending...
                  <div style={spinnerStyle}></div>
                </>
              ) : otpResendCooldown > 0 ? `${otpResendCooldown}s` : 'Send OTP'}
            </button>
          )}
        </div>

        {/* OTP Input & Verify Button: show if OTP sent but not verified */}
        {otpSent && !otpVerified && (
          <div style={{
            marginTop: '-4px', // Pull it up slightly
            paddingBottom: '8px', // Add some bottom padding to contain its elements
            minHeight: '80px', // Ensure enough space is reserved
          }}>
            <label style={labelStyle}>Enter OTP:</label>
            <div style={{ display: "flex", justifyContent: "space-around", maxWidth: 220, margin: '0 auto 10px' }}> {/* Centered OTP inputs */}
              {otpDigits.map((digit, idx) => (
                <input
                  key={idx}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (/^\d?$/.test(val)) {
                      const newOtp = [...otpDigits];
                      newOtp[idx] = val;
                      setOtpDigits(newOtp);
                      if (val !== '' && idx < 3) {
                        const nextInput = document.getElementById(`otp-input-${idx + 1}`);
                        if (nextInput) nextInput.focus();
                      }
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Backspace' && otpDigits[idx] === '' && idx > 0) {
                      const prevInput = document.getElementById(`otp-input-${idx - 1}`);
                      if (prevInput) prevInput.focus();
                    }
                  }}
                  id={`otp-input-${idx}`}
                  style={{
                    width: '37px',
                    height: '37px',
                    fontSize: '1.5em',
                    textAlign: 'center',
                    borderRadius: '8px', // Matched with other inputs
                    border: otpError ? '1px solid red' : (focusedInput === `otp-${idx}` ? `1px solid ${baseGreen}` : `1px solid ${lightGrayBorder}`),
                    outline: 'none',
                    boxShadow: focusedInput === `otp-${idx}` ? `0 0 0 2px ${baseGreen}40` : 'none',
                    backgroundColor: '#f9f9f9',
                    transition: 'border-color 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease',
                  }}
                  onFocus={() => setFocusedInput(`otp-${idx}`)}
                  onBlur={() => setFocusedInput('')}
                  disabled={verifyingOtp}
                />
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0' }}>
              <button
                type="button"
                onClick={verifyOtp}
                disabled={verifyingOtp || otpDigits.join('').length !== 4}
                style={{
                  padding: '10px 18px', // More padding for main buttons
                  backgroundColor: verifyingOtp || otpDigits.join('').length !== 4 ? disabledColor : baseGreen,
                  color: 'white',
                  border: 'none',
                  borderRadius: 6,
                  cursor: verifyingOtp || otpDigits.join('').length !== 4 ? 'default' : 'pointer',
                  fontWeight: 'bold',
                  fontSize: '1em',
                  opacity: verifyingOtp || otpDigits.join('').length !== 4 ? 0.8 : 1,
                  transition: 'background-color 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  if (!(verifyingOtp || otpDigits.join('').length !== 4)) {
                    e.currentTarget.style.backgroundColor = darkerGreen;
                  }
                }}
                onMouseLeave={(e) => {
                  if (!(verifyingOtp || otpDigits.join('').length !== 4)) {
                    e.currentTarget.style.backgroundColor = baseGreen;
                  }
                }}
              >
                {verifyingOtp ? (
                  <>
                    Verifying...
                    <div style={spinnerStyle}></div>
                  </>
                ) : 'Verify OTP'}
              </button>
              {otpResendCooldown > 0 ? (
                <span style={{ color: baseGreen, opacity: 0.7, fontSize: '0.9em', fontWeight: 600 }}>
                  Resend OTP in {otpResendCooldown}s
                </span>
              ) : (
                <button
                  type="button"
                  onClick={async () => {
                    setOtpDigits(['', '', '', '']);
                    await sendOtp();
                    setOtpError('');
                    setSuccess('');
                  }}
                  style={{
                    padding: '0px',
                    background: 'none',
                    color: baseGreen,
                    border: 'none',
                    textDecoration: 'underline',
                    cursor: 'pointer',
                    fontWeight: 600,
                    fontSize: '0.9em',
                    transition: 'color 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = darkerGreen;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = baseGreen;
                  }}
                >
                  Resend OTP
                </button>
              )}
            </div>
            {otpError && (
              <div style={{ color: '#ff5722', marginTop: 6, fontWeight: 'bold', textAlign: 'left', fontSize: '0.85em' }}>
                {otpError}
              </div>
            )}
          </div>
        )}

        {otpVerified && (
          <div style={{ color: 'green', marginTop: 8, fontWeight: 'bold', textAlign: 'left', fontSize: '0.9em' }}>
            Phone number verified
          </div>
        )}
      </div>

      {/* Password & Confirm Password (Side by Side) */}
      <div style={{ ...inputContainerStyle, display: 'flex', gap: '16px', position: 'relative' }}>
        <div style={{ flex: 1, position: 'relative' }}>
          <label style={labelStyle}>Password:</label>
          <input
            required
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            onFocus={() => { setIsPasswordFocused(true); setFocusedInput('password'); }}
            onBlur={() => { setIsPasswordFocused(false); setFocusedInput(''); }}
            placeholder="Enter password"
            style={{
              ...fieldBaseStyle,
              ...(focusedInput === 'password' ? fieldFocusStyle : {}),
            }}
          />
          {isPasswordFocused && (
            <div style={{
              fontSize: '0.85em',
              marginTop: '4px',
              position: 'absolute',
              left: 0,
              width: 'calc(100% + 16px)', // Extends across both password fields to cover them
              maxWidth: `calc(420px - 32px - ${16*2}px)`, /* Panel max-width - panel padding - gaps */
              // Calculate width more precisely: max-width of auth panel (420) - left/right padding (32*2) - gaps (16)
              // This is a rough estimate and might need fine-tuning if the parent sizes change.
              backgroundColor: 'white',
              padding: '8px 12px',
              zIndex: 10,
              top: 'calc(100% + 5px)',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)', // More prominent shadow
              borderRadius: '8px',
              boxSizing: 'border-box',
              textAlign: 'left',
            }}>
              {passwordRules.map((rule, index) => {
                const isValid = rule.test.test(form.password);
                return (
                  <div key={index} style={{ color: isValid ? baseGreen : '#ff5722' }}>
                    {isValid ? '✔' : '✖'} {rule.label}
                  </div>
                );
              })}
            </div>
          )}
        </div>
        <div style={{ flex: 1, position: 'relative' }}>
          <label style={labelStyle}>Confirm Password:</label>
          <input
            required
            type="password"
            name="confirmPassword"
            value={form.confirmPassword}
            onChange={handleChange}
            placeholder="Confirm password"
            style={{
              ...fieldBaseStyle,
              ...(focusedInput === 'confirmPassword' ? fieldFocusStyle : {}),
            }}
            onFocus={() => setFocusedInput('confirmPassword')}
            onBlur={() => setFocusedInput('')}
          />
        </div>
      </div>

      {/* State & District (Side by Side) */}
      <div style={{ ...inputContainerStyle, display: 'flex', gap: '16px' }}>
        <div style={{ flex: 1 }}>
          <label style={labelStyle}>State:</label>
          <select
            name="state"
            value={form.state}
            onChange={handleChange}
            required
            style={{
              ...selectFieldStyle,
              ...(focusedInput === 'state' ? fieldFocusStyle : {}),
            }}
            onFocus={() => setFocusedInput('state')}
            onBlur={() => setFocusedInput('')}
          >
            <option value="">Select State</option>
            <option value="Karnataka">Karnataka</option>
            <option value="Maharashtra">Maharashtra</option>
            <option value="Tamil Nadu">Tamil Nadu</option>
            <option value="Gujarat">Gujarat</option>
            <option value="Andhra Pradesh">Andhra Pradesh</option>
            <option value="Telangana">Telangana</option>
            <option value="West Bengal">West Bengal</option>
            <option value="Uttar Pradesh">Uttar Pradesh</option>
            <option value="Bihar">Bihar</option>
            <option value="Rajasthan">Rajasthan</option>
            <option value="Odisha">Odisha</option>
            <option value="Kerala">Kerala</option>
            <option value="Punjab">Punjab</option>
            <option value="Haryana">Haryana</option>
          </select>
        </div>
        <div style={{ flex: 1 }}>
          <label style={labelStyle}>District:</label>
          <select
            name="district"
            value={form.district}
            onChange={handleChange}
            required
            style={{
              ...selectFieldStyle,
              ...(focusedInput === 'district' ? fieldFocusStyle : {}),
            }}
            onFocus={() => setFocusedInput('district')}
            onBlur={() => setFocusedInput('')}
          >
            <option value="">Select District</option>
            <option value="Pune">Pune</option>
            <option value="Nashik">Nashik</option>
            <option value="Bengaluru">Bengaluru</option>
            <option value="Amritsar">Amritsar</option>
          </select>
        </div>
      </div>

      {/* Referral Code (Full Width) */}
      <div style={inputContainerStyle}>
        <label style={labelStyle}>Referral Code:</label>
        <input
          type="text"
          name="referral_code"
          value={form.referral_code}
          onChange={handleChange}
          placeholder="Enter referral code (optional)"
          style={{
            ...fieldBaseStyle,
            ...(focusedInput === 'referral_code' ? fieldFocusStyle : {}),
          }}
          onFocus={() => setFocusedInput('referral_code')}
          onBlur={() => setFocusedInput('')}
        />
      </div>

      {/* Submit Button */}
      <div style={{ marginTop: '19px' }}> {/* More margin before the button */}
        <button
          type="submit"
          disabled={loading}
          style={{
            width: '100%',
            padding: '12px', // Increased padding for a more substantial button
            backgroundColor: loading ? disabledColor : baseGreen,
            color: 'white',
            border: 'none',
            borderRadius: '8px', // Matched with input rounding
            fontSize: '1.15em', // Slightly larger font for prominence
            fontWeight: 'bold',
            cursor: loading ? 'not-allowed' : 'pointer',
            opacity: loading ? 0.8 : 1,
            transition: 'background-color 0.3s ease',
            boxShadow: loading ? 'none' : '0 4px 10px rgba(37, 115, 65, 0.3)', // Subtle shadow
          }}
          onMouseEnter={(e) => {
            if (!loading) {
              e.currentTarget.style.backgroundColor = darkerGreen;
              e.currentTarget.style.boxShadow = '0 6px 14px rgba(37, 115, 65, 0.4)'; // Deeper shadow on hover
            }
          }}
          onMouseLeave={(e) => {
            if (!loading) {
              e.currentTarget.style.backgroundColor = baseGreen;
              e.currentTarget.style.boxShadow = '0 4px 10px rgba(37, 115, 65, 0.3)';
            }
          }}
        >
          {loading ? (
            <>
              Registering...
              <div style={spinnerStyle}></div>
            </>
          ) : 'Register'}
        </button>
      </div>

      {/* Error and Success Messages */}
      {error && <div style={{ color: '#ff5722', marginTop: '16px', textAlign: 'center', fontWeight: 'bold', fontSize: '0.9em' }}>{error}</div>}
      {success && <div style={{ color: 'green', marginTop: '16px', textAlign: 'center', fontWeight: 'bold', fontSize: '0.9em' }}>{success}</div>}
    </form>
  );
};

export default RegistrationForm;