Hello,

I think a README is really needed for this project, since it's not really my cleanest one, but it gets the job done.
Basically it's a combination of a "Decorate My Tree" website, and a Slack Bot. In my case, I made a Slack bot that uses a command (/gift)
and uploads the arguments of the command to my FireBase server, which gets shown on my website. Command format will be mentioned later.
To be warned: If you plan on testing it, you need your own .env file and serviceAccountKey file, which are the keys for my own Slack bot and
database.
However you can still try my bot here: https://hackclub.enterprise.slack.com/archives/C0D00J2NZ46
And my website here, where you can even put gift manually :D https://larpmester.github.io/Slack-Bot-and-Website/
Command format:
/gift <username> <message> <giftNumber>
  !!Message needs to be surrounded by " marks.
  !!giftNumber can either be 1 (which places a candy cane) or 2 (which places a present).
