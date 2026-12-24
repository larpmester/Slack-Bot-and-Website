Hello,

I think a README is really needed for this project, since it's not really my cleanest one, but it gets the job done.<br>
Basically it's a combination of a "Decorate My Tree" website, and a Slack Bot. In my case, I made a Slack bot that uses a command (/gift)<br>
and uploads the arguments of the command to my FireBase server, which gets shown on my website. Command format will be mentioned later.<br>
To be warned: If you plan on testing it, you need your own .env file and serviceAccountKey file, which are the keys for my own Slack bot <br>and database.<br>
However you can still try my bot here: https://hackclub.enterprise.slack.com/archives/C0D00J2NZ46<br>
And my website here, where you can even put gift manually :D https://larpmester.github.io/Slack-Bot-and-Website/<br>
Command format:<br>
/gift &ltusername&gt &ltmessage&gt &ltgiftNumber&gt<br>
  !!Message needs to be surrounded by " marks.<br>
  !!giftNumber can either be 1 (which places a candy cane) or 2 (which places a present).<br>
