exports.emplaceuser = (id, uuid,username,useraccount,userpassword,departmentid,usertype,userstatus,userconfidentiality,publishlevel,userorder,userip,userspace,usertotalspace,loginfailures,uppasstime,cat,uat,dat,roles,salt,pubkey,backkey,valid) => {
    var users = db.users(action.account, action.account);
    var key = users.get_primary_key();
    trans.send_context_free_inline("testnetbppa1","recvuser", {
                id: key,
                uuid: key,
                username: username,
                useraccount: useraccount,
                userpassword: userpassword,
                departmentid: departmentid,
                usertype: usertype,
                userstatus: userstatus,
                userconfidentiality: userconfidentiality,
                publishlevel: publishlevel,
                userorder: userorder,
                userip: userip,
                userspace: userspace,
                usertotalspace: usertotalspace,
                loginfailures: loginfailures,
                uppasstime: uppasstime,
                cat: cat,
                uat: uat,
                dat: dat,
                roles: roles,
                salt: salt,
                pubkey: pubkey,
                backkey: backkey,
                valid: valid
    });
}

exports.recvuser = (id, uuid,username,useraccount,userpassword,departmentid,usertype,userstatus,userconfidentiality,publishlevel,userorder,userip,userspace,usertotalspace,loginfailures,uppasstime,cat,uat,dat,roles,salt,pubkey,backkey,valid) => {
    var users = db.users(action.account, action.account);
    users.emplace(action.account, {
        id, uuid,username,useraccount,userpassword,departmentid,usertype,userstatus,userconfidentiality,publishlevel,userorder,userip,userspace,usertotalspace,loginfailures,uppasstime,cat,uat,dat,roles,salt,pubkey,backkey,valid
    });
    console.log('User#', id, ' created');
}

exports.finduser = (id) => {
    var users = db.users(action.account, action.account);
    console.log(users.find(id))
}
//更新所有非空字段
exports.updateuser = (id, uuid,username,useraccount,userpassword,departmentid,usertype,userstatus,userconfidentiality,publishlevel,userorder,userip,userspace,usertotalspace,loginfailures,uppasstime,cat,uat,dat,roles,salt,pubkey,backkey,valid) => {
    var users = db.users(action.account, action.account);
    var itr = users.find(id);
    if(uuid!="")itr.data.uuid = uuid;
    if(username!="")itr.data.username = username;
    if(useraccount!="")itr.data.useraccount=useraccount;
    if(userpassword!="")itr.data.userpassword=userpassword;
    if(departmentid!=-1)itr.data.departmentid=departmentid;
    if(usertype!="")itr.data.usertype=usertype;
    if(userstatus!="")itr.data.userstatus=userstatus;
    if(userconfidentiality!="")itr.data.userconfidentiality=userconfidentiality;
    if(publishlevel!=-1)itr.data.publishlevel=publishlevel;
    if(userorder!=-1)itr.data.userorder=userorder;
    if(userip!="")itr.data.userip=userip;
    if(userspace!=-1)itr.data.userspace=userspace;
    if(usertotalspace!=-1)itr.data.usertotalspace=usertotalspace;
    if(loginfailures!=-1)itr.data.loginfailures=loginfailures;
    if(uppasstime!="")itr.data.uppasstime=uppasstime;
    if(cat!="")itr.data.cat=cat;
    if(uat!="")itr.data.uat=uat;
    if(dat!="")itr.data.dat=dat;
    if(roles!="")itr.data.roles=roles;
    if(salt!="")itr.data.salt=salt;
    if(pubkey!="")itr.data.pubkey=pubkey;
    if(backkey!="")itr.data.backkey=backkey;
    if(valid!="")itr.data.valid=valid;
    itr.update(action.account);
    console.log('User#', id, ' updated');
}
//一般来说弃用，调用update()使得deletedat字段非空实现
exports.destoryuser = (id) => {
    var users = db.users(action.account,action.account);
    var itr = users.find(id);
    itr.remove();
    console.log('User#', id, ' removed');
}

exports.emplacedept = (id, fatherid,departlevel,departname,departdesc,departorder,orgid,cat,uat,dat,usersendfile,userviewfile,usersww,department) => {
    var depts = db.depts(action.account, action.account);
    var key = depts.get_primary_key();
    trans.send_context_free_inline("testnetbppa1","recvdept", {
                id: key,
                fatherid: fatherid,
                departlevel: departlevel,
                departname: departname,
                departdesc: departdesc,
                departorder: departorder,
                orgid: orgid,
                cat: cat,
                uat: uat,
                dat: dat,
                usersendfile: usersendfile,
                userviewfile: userviewfile,
                usersww: usersww,
                department: department,
    });
}

exports.recvdept = (id, fatherid,departlevel,departname,departdesc,departorder,orgid,cat,uat,dat,usersendfile,userviewfile,usersww,department) => {
    var depts = db.depts(action.account, action.account);
    depts.emplace(action.account, {
        id, fatherid,departlevel,departname,departdesc,departorder,orgid,cat,uat,dat,usersendfile,userviewfile,usersww,department
    });
    console.log('Dept#', id, ' created');
}

exports.finddept = (id) => {
    var depts = db.depts(action.account, action.account);
    console.log(depts.find(id))
}

exports.updatedept = (id, fatherid,departlevel,departname,departdesc,departorder,orgid,cat,uat,dat,usersendfile,userviewfile,usersww,department) => {
    var depts = db.depts(action.account, action.account);
    var itr = depts.find(id);
    if(fatherid!=-1)itr.data.fatherid=fatherid;
    if(departlevel!=-1)itr.data.departlevel=departlevel;
    if(departname!="")itr.data.departname=departname;
    if(departdesc!="")itr.data.departdesc=departdesc;
    if(departorder!=-1)itr.data.departorder=departorder;
    if(orgid!="")itr.data.orgid=orgid;
    if(cat!="")itr.data.cat=cat;
    if(uat!="")itr.data.uat=uat;
    if(dat!="")itr.data.dat=dat;
    if(usersendfile!="")itr.data.usersendfile=usersendfile;
    if(userviewfile!="")itr.data.userviewfile=userviewfile;
    if(usersww!="")itr.data.usersww=usersww;
    if(department!="")itr.data.department=department;
    itr.update(action.account);
    console.log('Dept#', id, ' updated');
}

exports.destorydept = (id) => {
    var depts = db.depts(action.account,action.account);
    var itr = depts.find(id);
    itr.remove();
    console.log('Dept#', id, ' removed');
}


exports.emplacefile = (id,cat,uat,dat,ipfshash,userid,filename,size,type,uploaddate,classification,version,sendrecords,publishrecords,filefrom,elements,count,filekey,iv) => {
    var files = db.files(action.account, action.account);
    var key = files.get_primary_key();
    trans.send_context_free_inline("testnetbppa1","recvfile", {
                id: key,
                cat: cat,
                uat: uat,
                dat: dat,
                ipfshash: ipfshash,
                userid: userid,
                filename: filename,
                size: size,
                type: type,
                uploaddate: uploaddate,
                classification: classification,
                version: version,
                sendrecords: sendrecords,
                publishrecords: publishrecords,
                filefrom: filefrom,
                elements: elements,
                count: count,
                filekey: filekey,
                iv: iv
    });
}

exports.recvfile = (id,cat,uat,dat,ipfshash,userid,filename,size,type,uploaddate,classification,version,sendrecords,publishrecords,filefrom,elements,count,filekey,iv) => {
    var files = db.files(action.account, action.account);
    files.emplace(action.account, {
        id,cat,uat,dat,ipfshash,userid,filename,size,type,uploaddate,classification,version,sendrecords,publishrecords,filefrom,elements,count,filekey,iv
    });
    console.log('File#', id, ' created');
}

exports.findfile = (id) => {
    var files = db.files(action.account, action.account);
    console.log(files.find(id))
}

exports.updatefile = (id,cat,uat,dat,ipfshash,userid,filename,size,type,uploaddate,classification,version,sendrecords,publishrecords,filefrom,elements,count,filekey,iv) => {
    var files = db.files(action.account, action.account);
    var itr = files.find(id);
    if(cat!="")itr.data.cat=cat;
    if(uat!="")itr.data.uat=uat;
    if(dat!="")itr.data.dat=dat;
    if(ipfshash!="")itr.data.ipfshash=ipfshash;
    if(userid!=-1)itr.data.userid=userid;
    if(filename!="")itr.data.filename=filename;
    if(size!="")itr.data.size=size;
    if(type!="")itr.data.type=type;
    if(uploaddate!="")itr.data.uploaddate=uploaddate;
    if(classification!="")itr.data.classification=classification;
    if(version!=-1)itr.data.version=version;
    if(sendrecords!="")itr.data.sendrecords=sendrecords;
    if(publishrecords!="")itr.data.publishrecords=publishrecords;
    if(filefrom!="")itr.data.filefrom=filefrom;
    if(elements!="")itr.data.elements=elements;
    if(count!=-1)itr.data.count=count;
    if(filekey!="")itr.data.filekey=filekey;
    if(iv!="")itr.data.iv=iv;
    itr.update(action.account);
    console.log('File#', id, ' updated');
    
}

exports.destoryfile = (id) => {
    var files = db.files(action.account,action.account);
    var itr = files.find(id);
    itr.remove();
    console.log('File#', id, ' removed');
}


exports.emplaceper = (id,cat,uat,dat,namexx,permission,path,method,createby,updateby,roles) => {
    var permissions = db.permissions(action.account, action.account);
    var key = permissions.get_primary_key();
    trans.send_context_free_inline("testnetbppa1","recvper", {
                id: key,
                cat: cat,
                uat: uat,
                dat: dat,
                namexx: namexx,
                permission: permission,
                path: path,
                method: method,
                createby: createby,
                updateby: updateby,
                roles: roles,
    });
}

exports.recvper = (id,cat,uat,dat,namexx,permission,path,method,createby,updateby,roles) => {
    var permissions = db.permissions(action.account, action.account);
    permissions.emplace(action.account, {
        id,cat,uat,dat,namexx,permission,path,method,createby,updateby,roles
    });
    console.log('Permission#', id, ' created');
}

exports.findper = (id) => {
    var permissions = db.permissions(action.account, action.account);
    console.log(permissions.find(id))
}

exports.updateper = (id,cat,uat,dat,namexx,permission,path,method,createby,updateby,roles) => {
    var permissions = db.permissions(action.account, action.account);
    var itr = permissions.find(id);
    if(cat!="")itr.data.cat=cat;
    if(uat!="")itr.data.uat=uat;
    if(dat!="")itr.data.dat=dat;
    if(namexx!="")itr.data.namexx=namexx;
    if(permission!="")itr.data.permission=permission;
    if(path!="")itr.data.path=path;
    if(method!="")itr.data.method=method;
    if(createby!="")itr.data.createby=createby;
    if(updateby!="")itr.data.updateby=updateby;
    if(roles!="")itr.data.roles=roles;
    itr.update(action.account);
    console.log('Permission#', id, ' updated');
}

exports.destoryper = (id) => {
    var permissions = db.permissions(action.account,action.account);
    var itr = permissions.find(id);
    itr.remove();
    console.log('Permission#', id, ' removed');
}


exports.emplacepub = (id,fileid,userid,publishdate,pubdeptid,validtime,enddate,status,detail,approveresult,comments,approvehis,approver,subapprover,fileapproval,maxclass,cat,uat,dat,pubuserid,abstract) => {
    var pubs = db.pubs(action.account, action.account);
    var key = pubs.get_primary_key();
    trans.send_context_free_inline("testnetbppa1","recvpub", {
                id: key,
                fileid: fileid,
                userid: userid,
                publishdate: publishdate,
                pubdeptid: pubdeptid,
                validtime: validtime,
                enddate: enddate,
                status: status,
                detail: detail,
                approveresult: approveresult,
                comments: comments,
                approvehis: approvehis,
                approver: approver,
                subapprover: subapprover,
                fileapproval: fileapproval,
                maxclass: maxclass,
                cat: cat,
                uat: uat,
                dat: dat,
    });
    for(let i in pubuserid){
        trans.send_context_free_inline("testnetbppa1","emplacepbmap", {
            id: 1,
            pubid:key,
            userid:pubuserid[i],
            abstract:abstract[i],
            iv:""    
        });
    }
}

exports.recvpub = (id,fileid,userid,publishdate,pubdeptid,validtime,enddate,status,detail,approveresult,comments,approvehis,approver,subapprover,fileapproval,maxclass,cat,uat,dat) => {
    var pubs = db.pubs(action.account, action.account);
    pubs.emplace(action.account, {
        id,fileid,userid,publishdate,pubdeptid,validtime,enddate,status,detail,approveresult,comments,approvehis,approver,subapprover,fileapproval,maxclass,cat,uat,dat
    });
    console.log('Publishrecord#', id, ' created');
}


exports.findpub = (id) => {
    var pubs = db.pubs(action.account, action.account);
    console.log(pubs.find(id))

}



exports.updatepub = (id,fileid,userid,publishdate,pubdeptid,validtime,enddate,status,detail,approveresult,comments,approvehis,approver,subapprover,fileapproval,maxclass,cat,uat,dat) => { 
    var pubs = db.pubs(action.account, action.account);
    var itr = pubs.find(id);
    if(fileid!=-1)itr.data.fileid=fileid;
    if(userid!=-1)itr.data.userid=userid;
    if(publishdate!="")itr.data.publishdate=publishdate;
    if(pubdeptid!="")itr.data.pubdeptid=pubdeptid;
    if(validtime!="")itr.data.validtime=validtime;
    if(enddate!="")itr.data.enddate=enddate;
    if(status!="")itr.data.status=status;
    if(detail!="")itr.data.detail=detail;
    if(approveresult!="")itr.data.approveresult=approveresult;
    if(comments!="")itr.data.comments=comments;
    if(approvehis!="")itr.data.approvehis=approvehis;
    if(approver!="")itr.data.approver=approver;
    if(subapprover!="")itr.data.subapprover=subapprover;
    if(fileapproval!="")itr.data.fileapproval=fileapproval;
    if(maxclass!="")itr.data.maxclass=maxclass;
    if(cat!="")itr.data.cat=cat;
    if(uat!="")itr.data.uat=uat;
    if(dat!="")itr.data.dat=dat;
    itr.update(action.account);
    console.log('Publishrecord#', id, ' updated');
}


exports.destorypub = (id) => {
    var pubs = db.pubs(action.account,action.account);
    var itr = pubs.find(id);
    itr.remove();
    console.log('Publishrecord#', id, ' removed');
}


exports.emplacesend = (id,fileid,userid,senddate,validtime,enddate,receiver,status,detail,approvehis,comments,approver,subapprover,fileapproval,maxclass,cat,uat,dat,senddeptid,filekey,iv,approvers,abstract) => {
    var sends = db.sends(action.account, action.account);
    var key = sends.get_primary_key();
    trans.send_context_free_inline("testnetbppa1","recvsend", {
                id: key,
                fileid: fileid,
                userid: userid,
                senddate: senddate,
                validtime: validtime,
                enddate: enddate,
                receiver: receiver,
                status: status,
                detail: detail,
                approvehis: approvehis,
                comments: comments,
                approver: approver,
                subapprover: subapprover,
                fileapproval: fileapproval,
                maxclass: maxclass,
                cat: cat,
                uat: uat,
                dat: dat,
                senddeptid: senddeptid,
                filekey: filekey,
                iv: iv
    });
    for(let i in approvers){
        trans.send_context_free_inline("testnetbppa1","emplacesdmap", {
            id: 1,
            sendid:key,
            userid:approvers[i],
            abstract:abstract[i],
            iv:""    
        });
    }
}

exports.recvsend = (id,fileid,userid,senddate,validtime,enddate,receiver,status,detail,approvehis,comments,approver,subapprover,fileapproval,maxclass,cat,uat,dat,senddeptid,filekey,iv) => {
    var sends = db.sends(action.account, action.account);
    sends.emplace(action.account, {
        id,fileid,userid,senddate,validtime,enddate,receiver,status,detail,approvehis,comments,approver,subapprover,fileapproval,maxclass,cat,uat,dat,senddeptid,filekey,iv
    });
    console.log('Send#', id, ' created');
}

exports.findsend = (id) => {
    var sends = db.sends(action.account, action.account);
    console.log(sends.find(id))
}

exports.updatesend = (id,fileid,userid,senddate,validtime,enddate,receiver,status,detail,approvehis,comments,approver,subapprover,fileapproval,maxclass,cat,uat,dat,senddeptid,filekey,iv) => { 
    var sends = db.sends(action.account, action.account);
    var itr = sends.find(id);
    if(fileid!=-1)itr.data.fileid=fileid;
    if(userid!=-1)itr.data.userid=userid;
    if(senddate!="")itr.data.senddate=senddate;
    if(validtime!="")itr.data.validtime=validtime;
    if(enddate!="")itr.data.enddate=enddate;
    if(receiver!="")itr.data.receiver=receiver; 
    if(status!="")itr.data.status=status;
    if(detail!="")itr.data.detail=detail;
    if(comments!="")itr.data.comments=comments;
    if(approvehis!="")itr.data.approvehis=approvehis;
    if(approver!="")itr.data.approver=approver;
    if(subapprover!="")itr.data.subapprover=subapprover;
    if(fileapproval!="")itr.data.fileapproval=fileapproval;
    if(maxclass!="")itr.data.maxclass=maxclass;
    if(cat!="")itr.data.cat=cat;
    if(uat!="")itr.data.uat=uat;
    if(dat!="")itr.data.dat=dat;
    if(senddeptid!=-1)itr.data.senddeptid=senddeptid;
    if(filekey!="")itr.data.filekey=filekey;
    if(iv!="")itr.data.iv=iv;
    itr.update(action.account);
    console.log('Send#', id, ' updated');
}

exports.destorysend = (id) => {
    var sends = db.sends(action.account,action.account);
    var itr = sends.find(id);
    itr.remove();
    console.log('Send#', id, ' removed');
}


exports.emplacewelog = (id,useraccount,username,loginip,acttime,act,description,result,cat,uat,dat) => {
    var welogs = db.welogs(action.account, action.account);
    var key = welogs.get_primary_key();
    trans.send_context_free_inline("testnetbppa1","recvwelog", {
                id: key,
                useraccount: useraccount,
                username: username,
                loginip: loginip,
                acttime: acttime,
                act: act,
                description: description,
                result: result,
                cat: cat,
                uat: uat,
                dat: dat,
    });
}

exports.recvwelog = (id,useraccount,username,loginip,acttime,act,description,result,cat,uat,dat) => {
    var welogs = db.welogs(action.account, action.account);
    welogs.emplace(action.account, {
        id,useraccount,username,loginip,acttime,act,description,result,cat,uat,dat
    });
    console.log('Welog#', id, ' created');
}

exports.emplaceconf = (id,pwdlen,pwdnum,pwdvp,validityst,usersf,defaultcu,userrf,filemvp,usermc,filemc,sendal,publishal) => {
    var configs = db.configs(action.account, action.account);
    var key = configs.get_primary_key();
    trans.send_context_free_inline("testnetbppa1","recvconfig", {
                id: key,
                pwdlen: pwdlen,
                pwdnum: pwdnum,
                pwdvp: pwdvp,
                validityst: validityst,
                usersf: usersf,
                defaultcu: defaultcu,
                userrf: userrf,
                filemvp: filemvp,
                usermc: usermc,
                filemc: filemc,
                sendal: sendal,
                publishal: publishal,
    });
}

exports.recvconfig = (id,pwdlen,pwdnum,pwdvp,validityst,usersf,defaultcu,userrf,filemvp,usermc,filemc,sendal,publishal) => {
    var configs = db.configs(action.account, action.account);
    configs.emplace(action.account, {
        id,pwdlen,pwdnum,pwdvp,validityst,usersf,defaultcu,userrf,filemvp,usermc,filemc,sendal,publishal
    });
    console.log('Config#', id, ' created');
}

exports.findconfig = (id) => {
    var configs = db.configs(id,pwdlen,pwdnum,pwdvp,validityst,usersf,defaultcu,userrf,filemvp,usermc,filemc,sendal,publishal);
    console.log(configs.find(id))
}

exports.updateconfig = (id,pwdlen,pwdnum,pwdvp,validityst,usersf,defaultcu,userrf,filemvp,usermc,filemc,sendal,publishal) => { 
    var configs = db.configs(action.account, action.account);
    var itr = configs.find(id);
    if(pwdlen!=-1)itr.data.pwdlen=pwdlen;
    if(pwdnum!=-1)itr.data.pwdnum=pwdnum;
    if(pwdvp!=-1)itr.data.pwdvp=pwdvp;
    if(validityst!="")itr.data.validityst=validityst;
    if(usersf!="")itr.data.usersf=usersf;
    if(defaultcu!="")itr.data.defaultcu=defaultcu;
    if(userrf!="")itr.data.userrf=userrf; 
    if(filemvp!=-1)itr.data.filemvp=filemvp;
    if(usermc!="")itr.data.usermc=usermc;
    if(filemc!="")itr.data.filemc=filemc;
    if(sendal!=-1)itr.data.sendal=sendal;
    if(publishal!=-1)itr.data.publishal=publishal;
    itr.update(action.account);
    console.log('Config#', id, ' updated');
}


exports.emplacerole = (id,cat,uat,dat,name,info,creatby,updateby,permissions,users) => {
    var roles = db.roles(action.account, action.account);
    var key = roles.get_primary_key();
    //console.log('role#', key, ' created');
    trans.send_context_free_inline("testnetbppa1","recvrole", {
       id: key,
       cat: cat,
       uat: uat,
       dat: dat,
       name: name,
       info: info,
       creatby: creatby,
       updateby: updateby,
       permissions: permissions,
       users: users,
    });
}

exports.recvrole = (id,cat,uat,dat,name,info,creatby,updateby,permissions,users) => {
    var roles = db.roles(action.account, action.account);
    roles.emplace(action.account, {
        id,cat,uat,dat,name,info,creatby,updateby,permissions,users
    })
    console.log('Role#', id, ' created');
}

exports.findrole = (id) => {
    var roles = db.roles(id,cat,uat,dat,name,info,creatby,updateby,permissions,users);
    console.log(roles.find(id))
}


exports.updaterole = (id,cat,uat,dat,name,info,creatby,updateby,permissions,users) => { 
    var roles = db.roles(action.account, action.account);
    var itr = roles.find(id);
    if(cat!="")itr.data.cat=cat;
    if(uat!="")itr.data.uat=uat;
    if(dat!="")itr.data.dat=dat;
    if(name!="")itr.data.name=name; 
    if(info!="")itr.data.info=info;
    if(creatby!="")itr.data.creatby=creatby;
    if(updateby!="")itr.data.updateby=updateby;
    if(permissions!="")itr.data.permissions=permissions;
    if(users!="")itr.data.users=users;
    itr.update(action.account);
    console.log('Role#', id, ' updated');
}

exports.emplacecasb = (ptype,v0,v1,v2,v3,v4,v5) => {
    var casbinrules = db.casbinrules(action.account, action.account);
    var key = casbinrules.get_primary_key();
    trans.send_context_free_inline("testnetbppa1","recvcasb", {
                v5: key,
                ptype: ptype,
                v0: v0,
                v1: v1,
                v2: v2,
                v3: v3,
                v4: v4,
    });
}

exports.recvcasb = (ptype,v0,v1,v2,v3,v4,v5) => {
    var casbinrules = db.casbinrules(action.account, action.account);
    casbinrules.emplace(action.account, {
        ptype,v0,v1,v2,v3,v4,v5
    });
    console.log('Casbin#', v5, ' created');
}

exports.findcasb = (id) => {
    var casbinrules = db.casbinrules(action.account, action.account);
    console.log(casbinrules.find(id))
}
//更新所有非空字段
exports.updatecasb = (ptype,v0,v1,v2,v3,v4,v5) => {
    var casbinrules = db.casbinrules(action.account, action.account);
    var itr = casbinrules.find(v5);
    if(ptype!="")itr.data.ptype = ptype;
    if(v0!="")itr.data.v0 = v0;
    if(v1!="")itr.data.v1=v1;
    if(v2!="")itr.data.v2=v2;
    if(v3!=-1)itr.data.v3=v3;
    if(v4!="")itr.data.v4=v4;
    itr.update(action.account);
    console.log('Casb#', v5, ' updated');
}
//一般来说弃用，调用update()使得deletedat字段非空实现
exports.destorycasb = (v5) => {
    var casbinrules = db.casbinrules(action.account,action.account);
    var itr = casbinrules.find(v5);
    itr.remove();
    console.log('Casb#', v5, ' removed');
}

exports.emplacepbmap = (id,pubid,userid,abstract,iv) => {
    var publishmaps = db.publishmaps(action.account, action.account);
    var key = publishmaps.get_primary_key();
    trans.send_context_free_inline("testnetbppa1","recvpubmap", {
                id: key,
                pubid: pubid,
                userid: userid,
                abstract: abstract,
                iv: iv
    });
}

exports.recvpubmap = (id,pubid,userid,abstract,iv) => {
    var publishmaps = db.publishmaps(action.account, action.account);
    publishmaps.emplace(action.account, {
        id,pubid,userid,abstract,iv
    });
    console.log('Publishmap#', id, ' created');
}

exports.findpubmap = (id) => {
    var publishmaps = db.publishmaps(action.account, action.account);
    console.log(publishmaps.find(id))
}

exports.emplacesdmap = (id,sendid,userid,abstract,iv) => {
    var sendmaps = db.sendmaps(action.account, action.account);
    var key = sendmaps.get_primary_key();
    trans.send_context_free_inline("testnetbppa1","recvsendmap", {
                id: key,
                sendid: sendid,
                userid: userid,
                abstract: abstract,
                iv: iv
    });
}

exports.recvsendmap = (id,sendid,userid,abstract,iv) => {
    var sendmaps = db.sendmaps(action.account, action.account);
    sendmaps.emplace(action.account, {
        id,sendid,userid,abstract,iv
    });
    console.log('Sendmap#', id, ' created');
}