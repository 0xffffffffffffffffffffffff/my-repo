let tracker;
module.exports = (tr) => {
    tracker = tr;
    return {
        "testnetbppa1/recvuser": (db, messages) => {
            let user = db.models.user;
            try {
                messages.forEach((m) => {
                    if (`testnetbppa1/recvuser` !== `${m.act.account}/${m.act.name}`) return;
                    user.createSync(m.act.data);
                });
                console.info("recvuser");
                
            } catch (e) {
                console.error("user emplace Error:", e);
            }
        },
        "testnetbppa1/updateuser": (db, messages) => {
            let user = db.models.user;
            try {
                messages.forEach((m) => {
                    if (`testnetbppa1/updateuser` !== `${m.act.account}/${m.act.name}`) return;
                    let temp = user.getSync(m.act.data.id);
                    if(m.act.data.uuid!="")temp.uuid =m.act.data.uuid;
                    if(m.act.data.username!="")temp.username =m.act.data.username;
                    if(m.act.data.useraccount!="")temp.useraccount=m.act.data.useraccount;
                    if(m.act.data.userpassword!="")temp.userpassword=m.act.data.userpassword;
                    if(m.act.data.departmentid!=-1)temp.departmentid=m.act.data.departmentid;
                    if(m.act.data.usertype!="")temp.usertype=m.act.data.usertype;
                    if(m.act.data.userstatus!="")temp.userstatus=m.act.data.userstatus;
                    if(m.act.data.userconfidentiality!="")temp.userconfidentiality=m.act.data.userconfidentiality;
                    if(m.act.data.publishlevel!=-1)temp.publishlevel=m.act.data.publishlevel;
                    if(m.act.data.userorder!=-1)temp.userorder=m.act.data.userorder;
                    if(m.act.data.userip!="")temp.userip=m.act.data.userip;
                    if(m.act.data.userspace!=-1)temp.userspace=m.act.data.userspace;
                    if(m.act.data.usertotalspace!=-1)temp.usertotalspace=m.act.data.usertotalspace;
                    if(m.act.data.loginfailures!=-1)temp.loginfailures=m.act.data.loginfailures;
                    if(m.act.data.uppasstime!="")temp.uppasstime=m.act.data.uppasstime;
                    if(m.act.data.cat!="")temp.cat=m.act.data.cat;
                    if(m.act.data.uat!="")temp.uat=m.act.data.uat;
                    if(m.act.data.dat!="")temp.dat=m.act.data.dat;
                    if(m.act.data.roles!="")temp.roles=m.act.data.roles;
                    if(m.act.data.salt!="")temp.salt=m.act.data.salt;
                    if(m.act.data.pubkey!="")temp.pubkey=m.act.data.pubkey;
                    if(m.act.data.backkey!="")temp.backkey=m.act.data.backkey;
                    if(m.act.data.valid!="")temp.pubkey=m.act.data.valid;
                    temp.saveSync(temp);
                });
                console.info("updateuser")
            } catch (e) {
                console.error("user update Error:", e);
            }
        },
        "testnetbppa1/recvdept": (db, messages) => {
            let dept = db.models.dept;
            try {
                messages.forEach((m) => {
                    if (`testnetbppa1/recvdept` !== `${m.act.account}/${m.act.name}`) return;
                    dept.createSync(m.act.data);
                    //console.log(m.act.data);
                });
                console.info("recvdept");
            } catch (e) {
                console.error("dept emplace Error:", e);
            }
        },
        "testnetbppa1/updatedept": (db, messages) => {
            let dept = db.models.dept;
            try {
                messages.forEach((m) => {
                    if (`testnetbppa1/updatedept` !== `${m.act.account}/${m.act.name}`) return;
                    let temp = dept.getSync(m.act.data.id);
                    if(m.act.data.fatherid!=-1)temp.fatherid=m.act.data.fatherid;
                    if(m.act.data.departlevel!=-1)temp.departlevel=m.act.data.departlevel;
                    if(m.act.data.departname!="")temp.departname=m.act.data.departname;
                    if(m.act.data.departdesc!="")temp.departdesc=m.act.data.departdesc;
                    if(m.act.data.departorder!=-1)temp.departorder=m.act.data.departorder;
                    if(m.act.data.orgid!="")temp.orgid=m.act.data.orgid;
                    if(m.act.data.cat!="")temp.cat=m.act.data.cat;
                    if(m.act.data.uat!="")temp.uat=m.act.data.uat;
                    if(m.act.data.dat!="")temp.dat=m.act.data.dat;
                    if(m.act.data.usersendfile!="")temp.usersendfile=m.act.data.usersendfile;
                    if(m.act.data.userviewfile!="")temp.userviewfile=m.act.data.userviewfile;
                    if(m.act.data.usersww!="")temp.usersww=m.act.data.usersww;
                    if(m.act.data.department!="")temp.department=m.act.data.department;
                    temp.saveSync(temp);
                    //console.log(temp);
                });
                console.info("updatedept");
            } catch (e) {
                console.error("dept update Error:", e);
            }
        },
        "testnetbppa1/recvfile":(db,messages) => {
            let file = db.models.file;
            try {
                messages.forEach((m) => {
                    if (`testnetbppa1/recvfile` !== `${m.act.account}/${m.act.name}`) return;
                    file.createSync(m.act.data);
                });
                console.info("recvfile");
            } catch (e) {
                console.error("file emplace Error:", e);
            }
        },
        "testnetbppa1/updatefile":(db,messages) => {
            let file = db.models.file;
            try {
                    messages.forEach((m) => {
                    if (`testnetbppa1/updatefile` !== `${m.act.account}/${m.act.name}`) return;
                    let temp = file.getSync(m.act.data.id);
                    if(m.act.data.cat!="")temp.cat=m.act.data.cat;
                    if(m.act.data.uat!="")temp.uat=m.act.data.uat;
                    if(m.act.data.dat!="")temp.dat=m.act.data.dat;
                    if(m.act.data.ipfshash!="")temp.ipfshash=m.act.data.ipfshash;
                    if(m.act.data.userid!=-1)temp.userid=m.act.data.userid;
                    if(m.act.data.filename!="")temp.filename=m.act.data.filename;
                    if(m.act.data.size!="")temp.size=m.act.data.size;
                    if(m.act.data.type!="")temp.type=m.act.data.type;
                    if(m.act.data.uploaddate!="")temp.uploaddate=m.act.data.uploaddate;
                    if(m.act.data.classification!="")temp.classification=m.act.data.classification;
                    if(m.act.data.version!=-1)temp.version=m.act.data.version;
                    if(m.act.data.sendrecords!="")temp.sendrecords=m.act.data.sendrecords;
                    if(m.act.data.publishrecords!="")temp.publishrecords=m.act.data.publishrecords;
                    if(m.act.data.filefrom!="")temp.filefrom=m.act.data.filefrom;
                    if(m.act.data.elements!="")temp.elements=m.act.data.elements;
                    if(m.act.data.count!=-1)temp.count=m.act.data.count;
                    if(m.act.data.filekey!="")temp.count=m.act.data.filekey;
                    if(m.act.data.iv!="")temp.iv=m.act.data.iv;
                    temp.saveSync(temp);
                });
                console.info("updatefile");
                    } catch (e) {
                            console.error("file update Error:", e);
                    }
        },
        "testnetbppa1/recvper":(db,messages) => {
            let permission = db.models.permission;
            try {
                messages.forEach((m) => {
                    if (`testnetbppa1/recvper` !== `${m.act.account}/${m.act.name}`) return;
                    permission.createSync(m.act.data);
                    //console.log(m.act.data);
                });
                console.info("recvper");
            } catch (e) {
                console.error("permission emplace Error:", e);
            }
        },
        "testnetbppa1/updateper":(db,messages) => {
            let permission = db.models.permission;
            try {
                    messages.forEach((m) => {
                    if (`testnetbppa1/updateper` !== `${m.act.account}/${m.act.name}`) return;
                    let temp = permission.getSync(m.act.data.id);
                    if(m.act.data.cat!="")temp.cat=m.act.data.cat;
                    if(m.act.data.uat!="")temp.uat=m.act.data.uat;
                    if(m.act.data.dat!="")temp.dat=m.act.data.dat;
                    if(m.act.data.namexx!="")temp.namexx=m.act.data.namexx;
                    if(m.act.data.permission!="")temp.permission=m.act.data.permission;
                    if(m.act.data.path!="")temp.path=m.act.data.path;
                    if(m.act.data.method!="")temp.method=m.act.data.method;
                    if(m.act.data.createby!="")temp.createby=m.act.data.createby;
                    if(m.act.data.updateby!="")temp.updateby=m.act.data.updateby;
                    if(m.act.data.roles!="")temp.roles=m.act.data.roles;
                    temp.saveSync(temp);
                });
                console.info("updatepermission");
                    } catch (e) {
                            console.error("permission update Error:", e);
                    }
        },
        "testnetbppa1/recvpub":(db,messages) => {
            let pub = db.models.pub;
            try {
                messages.forEach((m) => {
                    if (`testnetbppa1/recvpub` !== `${m.act.account}/${m.act.name}`) return;
                    pub.createSync(m.act.data);
                    //console.log(m.act.data);
                });
                console.info("recvpub");
            } catch (e) {
                console.error("pub emplace Error:", e);
            }
        },
        "testnetbppa1/updatepub":(db,messages) => {
            let pub = db.models.pub;
            try {
                       messages.forEach((m) => {
                    if (`testnetbppa1/updatepub` !== `${m.act.account}/${m.act.name}`) return;
                    let temp = pub.getSync(m.act.data.id);
                    if(m.act.data.fileid!=-1)temp.fileid=m.act.data.fileid;
                    if(m.act.data.userid!=-1)temp.userid=m.act.data.userid;
                    if(m.act.data.publishdate!="")temp.publishdate=m.act.data.publishdate;
                    if(m.act.data.pubdeptid!="")temp.pubdeptid=m.act.data.pubdeptid;
                    if(m.act.data.validtime!="")temp.validtime=m.act.data.validtime;
                    if(m.act.data.enddate!="")temp.enddate=m.act.data.enddate;
                    if(m.act.data.status!="")temp.status=m.act.data.status;
                    if(m.act.data.detail!="")temp.detail=m.act.data.detail;
                    if(m.act.data.approveresult!="")temp.approveresult=m.act.data.approveresult;
                    if(m.act.data.comments!="")temp.comments=m.act.data.comments;
                    if(m.act.data.approvehis!="")temp.approvehis=m.act.data.approvehis;
                    if(m.act.data.approver!="")temp.approver=m.act.data.approver;
                    if(m.act.data.subapprover!="")temp.subapprover=m.act.data.subapprover;
                    if(m.act.data.fileapproval!="")temp.fileapproval=m.act.data.fileapproval;
                    if(m.act.data.maxclass!="")temp.maxclass=m.act.data.maxclass;
                    if(m.act.data.cat!="")temp.cat=m.act.data.cat;
                    if(m.act.data.uat!="")temp.uat=m.act.data.uat;
                    if(m.act.data.dat!="")temp.dat=m.act.data.dat;
                    temp.saveSync(temp);
                });
                    console.info("updatepub");
                    } catch (e) {
                            console.error("pub update Error:", e);
                    }
        },
        "testnetbppa1/recvsend":(db,messages) => {
            let send = db.models.send;
            try {
                messages.forEach((m) => {
                    if (`testnetbppa1/recvsend` !== `${m.act.account}/${m.act.name}`) return;
                    send.createSync(m.act.data);
                    //console.log(m.act.data);
                    
                });
                console.info("recvsend");
            } catch (e) {
                console.error("send emplace Error:", e);
            }
    
        },
        "testnetbppa1/updatesend":(db,messages) => {
            let send = db.models.send;
            try {
                    messages.forEach((m) => {
                    if (`testnetbppa1/updatesend` !== `${m.act.account}/${m.act.name}`) return;
                    let temp = send.getSync(m.act.data.id);
                    if(m.act.data.fileid!=-1)temp.fileid=m.act.data.fileid;
                    if(m.act.data.userid!=-1)temp.userid=m.act.data.userid;
                    if(m.act.data.senddate!="")temp.senddate=m.act.data.senddate;
                    if(m.act.data.validtime!="")temp.validtime=m.act.data.validtime;
                    if(m.act.data.enddate!="")temp.enddate=m.act.data.enddate;
                    if(m.act.data.receiver!="")temp.receiver=m.act.data.receiver; 
                    if(m.act.data.status!="")temp.status=m.act.data.status;
                    if(m.act.data.detail!="")temp.detail=m.act.data.detail;
                    if(m.act.data.comments!="")temp.comments=m.act.data.comments;
                    if(m.act.data.approvehis!="")temp.approvehis=m.act.data.approvehis;
                    if(m.act.data.approver!="")temp.approver=m.act.data.approver;
                    if(m.act.data.subapprover!="")temp.subapprover=m.act.data.subapprover;
                    if(m.act.data.fileapproval!="")temp.fileapproval=m.act.data.fileapproval;
                    if(m.act.data.maxclass!="")temp.maxclass=m.act.data.maxclass;
                    if(m.act.data.cat!="")temp.cat=m.act.data.cat;
                    if(m.act.data.uat!="")temp.uat=m.act.data.uat;
                    if(m.act.data.dat!="")temp.dat=m.act.data.dat;
                    if(m.act.data.senddeptid!=-1)temp.senddeptid=m.act.data.senddeptid;
                    if(m.act.data.filekey!="")temp.filekey=m.act.data.filekey;
                    if(m.act.data.iv!="")temp.iv=m.act.data.iv;
                    temp.saveSync(temp);
                });
                console.info("updatesend");
                    } catch (e) {
                            console.error("send update Error:", e);
                    }
    	},
    	"testnetbppa1/recvwelog": (db, messages) => {
            let welog = db.models.welog;
            try {
                messages.forEach((m) => {
                    if (`testnetbppa1/recvwelog` !== `${m.act.account}/${m.act.name}`) return;
                    welog.createSync(m.act.data);
                    //console.log(m.act.data);
                });
                console.info("recvwelog");
            } catch (e) {
                console.error("welog emplace Error:", e);
            }
        },
        "testnetbppa1/recvconfig": (db, messages) => {
            let config = db.models.config;
            try {
                messages.forEach((m) => {
                    if (`testnetbppa1/recvconfig` !== `${m.act.account}/${m.act.name}`) return;
                    config.createSync(m.act.data);
                    //console.log(m.act.data);
                });
                console.info("recvconfig");
            } catch (e) {
                console.error("config emplace Error:", e);
            }
        },
        "testnetbppa1/updateconfig":(db,messages) => {
            let config = db.models.config;
            try {
                    messages.forEach((m) => {
                    if (`testnetbppa1/updateconfig` !== `${m.act.account}/${m.act.name}`) return;
                    let temp = config.getSync(m.act.data.id);
                    if(m.act.data.pwdlen!=-1)temp.pwdlen=m.act.data.pwdlen;
                    if(m.act.data.pwdnum!=-1)temp.pwdnum=m.act.data.pwdnum;
                    if(m.act.data.pwdvp!=-1)temp.pwdvp=m.act.data.pwdvp;
                    if(m.act.data.validityst!="")temp.validityst=m.act.data.validityst;
                    if(m.act.data.usersf!="")temp.usersf=m.act.data.usersf;
                    if(m.act.data.defaultcu!="")temp.defaultcu=m.act.data.defaultcu;
                    if(m.act.data.userrf!="")temp.userrf=m.act.data.userrf; 
                    if(m.act.data.filemvp!=-1)temp.filemvp=m.act.data.filemvp;
                    if(m.act.data.usermc!="")temp.usermc=m.act.data.usermc;
                    if(m.act.data.filemc!="")temp.filemc=m.act.data.filemc;
                    if(m.act.data.sendal!=-1)temp.sendal=m.act.data.sendal;
                    if(m.act.data.publishal!=-1)temp.publishal=m.act.data.publishal;
                    temp.saveSync(temp);
                    //console.log(temp);
                    //console.log(m);
                    
                });
                console.info("updateconfig");
                    } catch (e) {
                            console.error("config update Error:", e);
                    }
    	},
        "testnetbppa1/recvrole": (db, messages) => {
            let role = db.models.role;
            try {
                messages.forEach((m) => {
                    if (`testnetbppa1/recvrole` !== `${m.act.account}/${m.act.name}`) return;
                    role.createSync(m.act.data);
                    //console.log(m.act.data);
                });
                console.info("recvrole");
            } catch (e) {
                console.error("role emplace Error:", e);
            }
        },
        "testnetbppa1/updaterole":(db,messages) => {
            let role = db.models.role;
            try {
                    messages.forEach((m) => {
                    if (`testnetbppa1/updaterole` !== `${m.act.account}/${m.act.name}`) return;
                    let temp = role.getSync(m.act.data.id);
                    if(m.act.data.cat!="")temp.cat=m.act.data.cat;
                    if(m.act.data.uat!="")temp.uat=m.act.data.uat;
                    if(m.act.data.dat!="")temp.dat=m.act.data.dat;
                    if(m.act.data.name!="")temp.name=m.act.data.name; 
                    if(m.act.data.info!="")temp.info=m.act.data.info;
                    if(m.act.data.creatby!="")temp.creatby=m.act.data.creatby;
                    if(m.act.data.updateby!="")temp.updateby=m.act.data.updateby;
                    if(m.act.data.permissions!="")temp.permissions=m.act.data.permissions;
                    if(m.act.data.users!="")temp.users=m.act.data.users;
                    temp.saveSync(temp);
                    //console.log(temp);
                    //console.log(m);
                });
                console.info("updaterole");
                    } catch (e) {
                            console.error("role update Error:", e);
                    }
    	},
        "testnetbppa1/recvcasb": (db, messages) => {
            let casbin_rule = db.models.casbin_rule;
            try {
                messages.forEach((m) => {
                    if (`testnetbppa1/recvcasb` !== `${m.act.account}/${m.act.name}`) return;
                    //casbin_rule.createSync(m.act.data);
                    db.driver.execQuerySync(`insert into casbin_rule (\`v5\`,\`p_type\`,\`v0\`,\`v1\`,\`v2\`,\`v3\`,\`v4\`,\`id\`) values ("${m.act.data.v5}","${m.act.data.ptype}","${m.act.data.v0}","${m.act.data.v1}","${m.act.data.v2}","${m.act.data.v3}","${m.act.data.v4}","${m.act.data.v5}")`);
                    console.log(m.act.data);
                });
                console.info("recvcasb");
            } catch (e) {
                console.error("casb emplace Error:", e);
            }
        },
        
        "testnetbppa1/updatecasb": (db, messages) => {
            let casbin_rule = db.models.casbin_rule;
            try {
                messages.forEach((m) => {
                    if (`testnetbppa1/updatecasb` !== `${m.act.account}/${m.act.name}`) return;
                    let temp = casbin_rule.getSync(m.act.data.v5);
                    if(m.act.data.ptype!="")temp.p_type =m.act.data.ptype;
                    if(m.act.data.v0!="")temp.v0 =m.act.data.v0;
                    if(m.act.data.v1!="")temp.v1=m.act.data.v1;
                    if(m.act.data.v2!="")temp.v2=m.act.data.v2;
                    if(m.act.data.v3!="")temp.v3=m.act.data.v3;
                    if(m.act.data.v4!="")temp.v4=m.act.data.v4;
                    temp.saveSync(temp);
                });
                console.info("updatecasb");
            } catch (e) {
                console.error("user update Error:", e);
            }
        },
        
        "testnetbppa1/destorycasb": (db, messages) => {
            let casbin_rule = db.models.casbin_rule;
            try {
                messages.forEach((m) => {
                    if (`testnetbppa1/destorycasb` !== `${m.act.account}/${m.act.name}`) return;
                    db.driver.execQuerySync(`delete from casbin_rule where v5 = "${m.act.data.v5}" `); 
                });
                console.info("destorycasb");
            } catch (e) {
                console.error("casb delete Error:", e);
            }
        },
        
        "testnetbppa1/recvpubmap": (db, messages) => {
            let recvpubmap = db.models.publishmap;
            try {
                messages.forEach((m) => {
                    if (`testnetbppa1/recvpubmap` !== `${m.act.account}/${m.act.name}`) return;
                    recvpubmap.createSync(m.act.data);
                });
                console.info("insertpubmap");
            } catch (e) {
                console.error("pubmap insert Error:", e);
            }
        },
        
        "testnetbppa1/recvsendmap": (db, messages) => {
            let recvsendmap = db.models.sendmap;
            try {
                messages.forEach((m) => {
                    if (`testnetbppa1/recvsendmap` !== `${m.act.account}/${m.act.name}`) return;
                    recvsendmap.createSync(m.act.data);
                });
                console.info("insertsendmap");
            } catch (e) {
                console.error("sendmap insert Error:", e);
            }
        }
    }
};