<?php
// The original Google OAuth flow is disabled pending credential rotation and a security review.
http_response_code(503);
exit('Google sign-in is temporarily disabled. Please use local sign-in.');
