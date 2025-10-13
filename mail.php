
<?php
include('smtp/PHPMailerAutoload.php');

$name = $_POST["name"];
$email = $_POST["email"];
$number = $_POST["number"];
$Enquiry = $_POST["message"];

// HTML Email Template
$message = "
    NEW ENQUIRY:-
    Name: $name
    Email: $email
    Mobile number: $number
    Message: $Enquiry
";

echo smtp_mailer('info@anandint', 'New Inquiry Received', $message);

function smtp_mailer($to,$subject, $msg){
	$mail = new PHPMailer(); 
	$mail->IsSMTP(); 
	$mail->SMTPAuth = true; 
	$mail->SMTPSecure = 'tls'; 
	$mail->Host = "smtp.gmail.com";
	$mail->Port = 587; 
	$mail->IsHTML(true);
	$mail->CharSet = 'UTF-8';
	//$mail->SMTPDebug = 2; 
	$mail->Username = "jhanavrojlookout@gmail.com";
	$mail->Password = "gbemyzesskyetgdu";
	$mail->SetFrom("jhanavrojlookout@gmail.com");
	$mail->Subject = $subject;
	$mail->Body =nl2b($msg);
	$mail->AddAddress($to);
	$mail->SMTPOptions=array('ssl'=>array(
		'verify_peer'=>false,
		'verify_peer_name'=>false,
		'allow_self_signed'=>false
	));
	if(!$mail->Send()){
		echo $mail->ErrorInfo;
	}else{
        
		header("Location: index.php ");
    exit();
	}
}
?>
