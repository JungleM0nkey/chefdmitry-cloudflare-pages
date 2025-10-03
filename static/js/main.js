$(document).ready(function(){ 
    //stretch the background across the screen
    //$('.header').height($(window).height());
    //$('.about').height($(window).height());
    //$('.contact').height($(window).height());
    //$('.faq').height($(window).height());
    $("#about-button").click(function() {
        $([document.documentElement, document.body]).animate({
            scrollTop: $("#about-page").offset().top
        }, 1000);
    });
    $("#contact-button").click(function() {
        $([document.documentElement, document.body]).animate({
            scrollTop: $("#contact-page").offset().top
        }, 1000);
    });
    $("#services-button").click(function() {
        $([document.documentElement, document.body]).animate({
            scrollTop: $("#services-page").offset().top
        }, 1000);
    });
    $("#faq-button").click(function() {
        $([document.documentElement, document.body]).animate({
            scrollTop: $("#faq-page").offset().top
        }, 1000);
    });
    
    //fix for scaling for mobile
    document.addEventListener('load', function() {
        var scale = 1 / (window.devicePixelRatio || 1);
        var content = 'width=device-width, initial-scale=' + scale;
    
        document.querySelector('meta[name="viewport"]').setAttribute('content', content)
    }, false)

    //send contact email
    $('form').on('submit', function(e){
        console.log('Sending email');
        e.preventDefault();
        url = "/contact"
        name = $('#contact-name').text()
        email = $('#contact-email').text()
        message = $('#contact-message').text()
        formData = new FormData()
        formData.append('name', $('#contact-name').val() )
        formData.append('email', $('#contact-email').val())
        formData.append('message', $('#contact-message').val())
        formData.append('g-recaptcha-response', grecaptcha.getResponse()) 
        $.ajax({
            type: 'POST',
            url: url,
            data: formData,
            processData: false,
            contentType: false,
            success: function(response) {
                grecaptcha.reset()
                if (response['email_sent'] == 'fail'){
                    console.log('Email not submitted');
                    $('#error-message').text('Error: please check the fields.')
                }else{
                    console.log('Email submitted');
                    $('#success-message').text('Thank you for contacting us!')
                }
                },
            error: function(response){
                grecaptcha.reset() 
                console.log('Email not submitted');
                $('#error-message').text('Error: failed sending email.')
            }
        });
    });

});