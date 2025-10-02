Feature: Automation test

Scenario: Validate register page heading and title
Given i open the homepage
Then i validate pageheading "CHALLENGE - Spot the BUGS!"
Then i validate pagetext "This page contains at least 15 bugs. How many of them can you spot?"
Then i validate pagetitle "QA Practice | Learn with RV"
Then i close browser

#bug - phone number label typo
Scenario: Validate register page labels 
Given i open the homepage
Then i validate "First Name" fieldlabel
Then i validate "Last Name" fieldlabel
Then i validate "Phone number" fieldlabel
Then i validate "Country" fieldlabel
Then i validate "Email address" fieldlabel
Then i validate "Password" fieldlabel
Then i close browser

Scenario: Validate sidepanel can be collapsed and expanded
Given i open the homepage
When i collapse the sidepanel
Then i validate sideplanel not displayed
When i expand the sidepanel
Then i validate sideplanel displayed
Then i close browser

#bug- unable to check checkbox
Scenario: Validate register page checkbox
Given i open the homepage
Then i validate checkbox text "I agree with the terms and conditions"
Then i check checkbox
Then i validate checkbox is checked
Then i close browser

Scenario: Validate home and contact links navigation
Given i open the homepage
When i click 'Home' link
Then i validate navigation to homepage
When i click 'Contact' link
Then i validate navigation to "contact-us" page
Then i close browser

Scenario: Validate recover password functionality works as expected
Given i open the homepage
Then i open recoverpassword page
Then i enter email "admin@admin.com"
Then i click recoverpassword button
Then i see recoverpassword instruction "An email with the new password has been sent to admin@admin.com. Please verify your inbox!"
Then i close browser

#Bug - Instruction displayed even when email is invalid
Scenario: Validate error on entering invalid email in recover password page
Given i open the homepage
Then i open recoverpassword page
Then i enter email "aa"
Then i click recoverpassword button
Then i donot see recoverpassword instruction "An email with the new password has been sent to admin@admin.com. Please verify your inbox!"
Then i close browser

Scenario: Validate login fails with invalid credentials
 Given i open the homepage
Then i open login page
Then i enter email "a@b.com"
Then i enter password "Abcdef"
Then i click submit button
Then i validate error "Bad credentials! Please try again! Make sure that you've registered."
Then i close browser

Scenario: Validate successful login 
Given i open the homepage
Then i open login page
Then i enter valid email and password
Then i click submit button
Then i validate navigation to "auth_ecommerce" page
Then i close browser

Scenario: Validate logout button works 
Given i successfully login
When i click 'Log Out' link
Then i validate navigation to "auth_ecommerce.html" page
Then i close browser

#Bug - button is always enabled
Scenario: Validate proceedtocheckout button disabled when cart total is $0
Given i successfully login
Then i validate proceedtocheckout button disabled
Then i close browser

Scenario: Validate product can be added to cart
Given i successfully login
Then i add product "Apple iPhone 12, 128GB, Black" to cart
Then i validate item name in cart "Apple iPhone 12, 128GB, Black"
Then i validate price in cart "$905.99"
Then i validate quantity in cart "1"
Then i validate totalprice "$905.99"
Then i close browser

#Bug - Not able to add same product to cart twice
Scenario: Validate adding same product to cart twice
Given i successfully login
Then i add product "Apple iPhone 12, 128GB, Black" to cart
Then i add product "Apple iPhone 12, 128GB, Black" to cart
Then i validate price in cart "$1811.98"
Then i validate quantity in cart "2"
Then i close browser

#Bug - Updating quantity doesn't update price in cart
Scenario: Validate price change on increasing quantity in cart
Given i successfully login
Then i add product "Apple iPhone 12, 128GB, Black" to cart
Then i change quantity to "2"
Then i validate quantity in cart "2"
Then i validate price in cart "$1811.98"
Then i validate totalprice "$1811.98"
Then i close browser

Scenario: Validate clicking remove, removes product from cart
Given i successfully login
Then i add product "Apple iPhone 12, 128GB, Black" to cart
Then i validate item name in cart "Apple iPhone 12, 128GB, Black"
Then i validate totalprice "$905.99"
Then i click remove button
Then i validate totalprice "$0"
Then i close browser

#Bug - Unable to update quantity to 0
Scenario: Validate updating quantity to 0 removes product from cart
Given i successfully login
Then i add product "Apple iPhone 12, 128GB, Black" to cart
Then i change quantity to "0"
Then i validate totalprice "$0"
Then i close browser

Scenario: Place an order successfully
Given i successfully login
Then i add product "Apple iPhone 12, 128GB, Black" to cart
Then i click proceedtocheckout button
Then i enter phonenumber "1234567890"
Then i enter street "Abc"
Then i enter city "Xyz"
Then i enter country "India"
Then i click submitorder button
Then i see confirmation message "Congrats! Your order of  $905.99  has been registered and will be shipped to Abc, Xyz - India."
Then i close browser

#Bug - Phone number field validation not working
Scenario: Validate phone number field only accepts numbers
Given i successfully login
Then i add product "Apple iPhone 12, 128GB, Black" to cart
Then i click proceedtocheckout button
Then i enter phonenumber "abc"
Then i see phonenumber empty
Then i close browser

#Bug - Able to place order when no product added to cart
Scenario: Validate unable to place order when no product added to cart
Given i successfully login
Then i click proceedtocheckout button
Then i enter phonenumber "1234567890"
Then i enter street "Abc"
Then i enter city "Xyz"
Then i enter country "India"
Then i click submitorder button
Then i donot see confirmation message "Congrats! Your order of  $0  has been registered and will be shipped to Abc, Xyz - India."
Then i close browser


Scenario: Add 2 different items to cart
Given i successfully login
Then i add product "Apple iPhone 12, 128GB, Black" to cart
Then i validate totalprice "$905.99"
Then i add product "Huawei Mate 20 Lite, 64GB, Black" to cart
Then i validate totalprice "$1142.11"

#Bug - On page refresh user gets logged out
Scenario: Validate user stays logged in on refresh
Given i successfully login
Then i refresh page
Then i see logout button displayed


