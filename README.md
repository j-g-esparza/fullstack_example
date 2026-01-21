# FullStack Todo Example

This repository demonstrates an example of a fullstack application built with React and Express

## Prerequisites
- Node.js and NPM installed
- An environment to run JavaScript
    - Having Node.js installed on your system
    - You can run JavaScript with Visual Studio code if you have the Node.js extension installed
- Linux/MacOS/WSL (Windows Subsystem for Linux) optional
    - There is an `installer.sh` script that automates building the source code so it can be run in development mode


## Checking Prerequisites
1. Check that you have Node and NPM installed, open a terminal and run

```sh
node --version
```

```sh
npm --version
```

If you get an error then you will need to go to [Download Node](https://nodejs.org/en/download) to download Node.js for your operating system.



## Installing Project
1. Please make sure to fork this repository to your personal GitHub. You will find the button to fork this repository near the top right part of the screen.

![Locate Fork GitHub Repo](doc/images/ForkRepo.png)

Press this button and on the next screen it will give you the option to fork the repository make sure to click the green button title "Create fork" to fork the repositoy to your own GitHub

2. Clone the repository to your machine, to do this open a new terminal and run

```sh
https://github.com/<github_repo_owner>/<github_repo_name>.git
```

To get the GitHub URL to clone the repo click on the green button title "<> Code" this will open a dropdown and you can copy the URL to clone this git repository to your system.

![Clone GitHub URL](doc/images/CloneGitHubURL.png)

## Getting Started
1. You will have to install your node packages from `package.json` to `node_modules`

To accomplish this, open this project in Visual Studio Code, and open a new terminal session

Run the command
```sh
npm install
```

2. After you have installed the node packages, in your terminal run the `installer.sh`. This will download the 

```sh
./installer.sh
```

3. Finally to run the project open a terminal and run this command:
```sh
npm run dev
```


## Available Commands

This following command is useful to install all node dependencies from `package.json` to your development environment.
```sh
npm install
```

This following command is useful to install a specific node dependency to your development environment.
```sh
npm install <package-name>
```


This following command lets you run your application and comes with auto reloading when changes are made in your JavaScript code files. This option is best used in development when developing the application
```sh
npm run dev
```

## Final Notes
If you followed all the steps above correctly your environment should be set up, if there are issues you will need to go back and fix them.