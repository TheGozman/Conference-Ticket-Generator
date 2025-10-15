const fileInput = document.querySelector(`#file-upload`);
const uploadImage = document.querySelector(`.upload-image`);
const uploadInfo = document.querySelector(`.upload-info`);
const fileEdit = document.querySelector(`.file-edit`);
const rmvBtn = document.querySelector(`.remove`);
const chgBtn = document.querySelector(`.change`);
const infoGroup = document.querySelector(`.info-group`);
const infoIcon = document.querySelector(`.info-icon`);
const info = document.querySelector(`.info`);
const fullName = document.querySelector(`#full-name`);
const gitUser = document.querySelector(`#git-username`);
const errorGroup = document.querySelector(`.error-group`);
const email = document.querySelector(`#new-email`);
const errorMsg = document.querySelector(`.error-group-two`);
const form = document.querySelector(`form`);
const pageContainer = document.querySelector(`.page-container`);
const nameDetail = document.querySelector(`.name-detail`);
const emailDetail = document.querySelector(`.email-detail`);
const imageDetail = document.querySelector(`.image-detail`);
const ticket = document.querySelector(`.ticket`);
const date = document.querySelector(`.date`);
const imageName = document.querySelector(`.image-name`);
const userImage = document.querySelector(`.user-image`);
const imageUserName = document.querySelector(`.ticket-username`);
const ticketID = document.querySelector(`.ticket-id`);

const previewFile = () => {
    let preview = uploadImage;
    let ticketAvatar = userImage;
    let file = fileInput.files[0];
    let reader = new FileReader();

    reader.onloadend = () => {
        preview.src = `${reader.result}`;
        ticketAvatar.src = `${reader.result}`;
        preview.style.padding = `0`;
    }

    if (file) {
        reader.readAsDataURL(file);
    } else {
        preview.style.background = ``;
    }
}

const uploadPic = (element) => {
    element.addEventListener(`change`, (evt) => {
        evt.preventDefault();
        fileInput.disabled = false;

        const file = evt.target.files[0];
        if (file) {
            const fileInBytes = file.size;
            const fileInKB = fileInBytes / 1024;
            const fileName = file.name;
            const checkExtension = (fileName) => {
                const parts = fileName.split('.');
                const extension = parts.pop();
                if (extension === 'jpg' || extension === 'png') {
                    return true;
                }
            };

            if (fileInKB <= 500 && checkExtension(fileName)) {
                previewFile();

                console.log(`Uploaded Successfully!`);
                fileInput.disabled = true;
                uploadInfo.style.display = `none`;
                fileEdit.style.display = 'flex';
                infoGroup.style.display = `flex`;
                errorGroup.style.display = `none`;
            } else {
                infoGroup.style.display = `none`;
                errorGroup.style.display = `flex`;
                console.log(`file too large!`);
            }
        }
    })
}

fileInput.addEventListener(`invalid`, (evt) => {
    evt.preventDefault();
    infoIcon.style.background = `url(Images/icon-error.svg)`
    info.style.color = `hsl(7, 71%, 60%)`;
})

fileInput.addEventListener(`focus`, (evt) => {
    infoIcon.style.background = `url(Images/icon-info.svg)`
    info.style.color = `#BEBCD1`;
})

uploadPic(fileInput);

rmvBtn.addEventListener(`click`, (evt) => {
    evt.preventDefault();
    uploadImage.style.background = `url(Images/icon-upload.svg) left 0 top 0 / 80%, #322E53`;
    uploadImage.style.backgroundRepeat = `no-repeat`;
    uploadImage.style.backgroundPosition = `center`;
    fileEdit.style.display = 'none';
    uploadInfo.style.display = `block`;
    fileInput.disabled = false;
})

chgBtn.addEventListener(`click`, (evt) => {
    evt.preventDefault();
    fileInput.disabled = false;
    console.log(`clicked!`)
    fileInput.click();
})

email.addEventListener(`invalid`, (evt) => {
    evt.preventDefault();
    email.style.borderColor = `hsl(7, 71%, 60%)`;
    errorMsg.style.display = `flex`;
})

email.addEventListener(`focus`, (evt) => {
    email.style.borderColor = `#BEBCD1`;
    errorMsg.style.display = `none`;
})

const months = [`Jan`, `Feb`, `Mar`, `Apr`, `May`, `Jun`, `Jul`, `Aug`, `Sep`, `Oct`, `Nov`, `Dec`];

const year = new Date().getFullYear();
const monthNum = new Date().getMonth();
const month = months[monthNum];
const day = new Date().getDate();

const dateVar = `${month} ${day}, ${year}`;

const randomNum = Math.floor(Math.random() * 10000);
const fiveDigitString = String(randomNum).padStart(5, '0');

form.addEventListener(`submit`, (evt) => {
    evt.preventDefault();
    setTimeout(() => {
        if (fullName.value && gitUser.value) {
            pageContainer.style.display = `none`;
            ticket.style.display = `block`;

            nameDetail.textContent = `${fullName.value}!`;
            emailDetail.textContent = email.value;
            date.textContent = dateVar;
            imageName.textContent = fullName.value;
            imageUserName.textContent = gitUser.value;
            ticketID.textContent = `#${fiveDigitString}`;
        }
    }, 3000);
})